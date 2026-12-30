/** Supplied PNGs and pure sprite geometry keep state transitions aligned and open corridors visible. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import * as engine from '../src/game/engine';
import { createMovement, finishMovement, requestMovement, resetMovement } from '../src/game/controls';
import { connections } from '../src/game/stages/connections';
import CanvasKitInit from 'canvaskit-wasm';
import { mechanismRect, openDoorPosts } from '../src/components/mechanismGeometry';

test('all 24 supplied mechanism sprites decode with their shared manifest canvas sizes', async () => {
  const kit = await CanvasKitInit({ locateFile: () => require.resolve('canvaskit-wasm/bin/canvaskit.wasm') });
  const manifest: { path: string; dimensions: number[] }[] = JSON.parse(readFileSync('assets/m3/manifest.json', 'utf8'));
  const sprites = manifest.filter(item => item.path.startsWith('mechanisms/'));
  assert.equal(sprites.length, 24);
  const references = readFileSync('src/mechanismAssets.ts', 'utf8');
  for (const entry of sprites) {
    assert.ok(references.includes(entry.path));
    const image = kit.MakeImageFromEncoded(readFileSync('assets/m3/' + entry.path)); assert.ok(image, entry.path);
    assert.deepEqual([image.width(), image.height()], entry.dimensions);
    const expected = entry.path.includes('switch') ? [268, 216] : entry.path.includes('vertical') ? [216, 410] : [410, 216];
    assert.deepEqual(entry.dimensions, expected); image.delete();
  }
});
test('sprite bounds preserve aspect and center; open posts leave a passage wider than the ball', () => {
  for (const cell of [17.3, 32, 64]) for (const orientation of [undefined, 'horizontal', 'vertical'] as const) {
    const point = { row: 2, col: 3 }, rect = mechanismRect(point, cell, orientation);
    assert.ok(Math.abs(rect.x + rect.width / 2 - 3.5 * cell) < 1e-8);
    assert.ok(Math.abs(rect.y + rect.height / 2 - 2.5 * cell) < 1e-8);
    assert.ok(rect.width <= cell * (orientation ? 1.4 : 1) + 1e-8 && rect.height <= cell * (orientation ? 1.4 : 1) + 1e-8);
    const ratio = orientation ? orientation === 'horizontal' ? 410 / 216 : 216 / 410 : 268 / 216;
    assert.ok(Math.abs(rect.width / rect.height - ratio) < 1e-8);
    if (orientation) {
      const [a, b] = openDoorPosts(rect, orientation);
      const gap = orientation === 'horizontal' ? b!.x - a!.x - a!.width : b!.y - a!.y - a!.height;
      assert.ok(gap >= cell * 0.64);
    }
  }
});

test('Level 21 clears the closed bar before its buffered crossing, even while the fade is still at frame zero', () => {
  type Element = { type: unknown; props: Record<string, unknown> };
  type Sprite = (props: Element['props']) => Element;
  const exports = {} as { Mechanisms: (props: { level: engine.Level; painted: readonly string[]; cell: number }) => Element };
  const jsx = (type: unknown, props: Element['props']): Element => ({ type, props });
  const modules: Record<string, unknown> = {
    react: { memo: (value: unknown) => value, useEffect: () => {}, useMemo: (factory: () => unknown) => factory() },
    'react/jsx-runtime': { jsx, jsxs: jsx },
    '@shopify/react-native-skia': {
      Circle: 'Circle', Group: 'Group', Image: 'Image', RoundedRect: 'RoundedRect', useImage: () => null,
      Skia: { PathBuilder: { Make: () => ({ addRect() {}, detach() {} }) } },
    },
    'react-native-reanimated': { useSharedValue: () => ({ value: 0 }), useDerivedValue: (get: () => number) => get() },
    '../game/engine': engine,
    '../mechanismAssets': { mechanismImages: { cyan: { vertical: {} } }, mechanismColors: { cyan: 'cyan' } },
    './mechanismGeometry': { mechanismRect, openDoorPosts },
  };
  const source = readFileSync('src/components/Mechanisms.tsx', 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  runInNewContext(compiled, { exports, require: (name: string) => modules[name] });
  const level = connections[0]!;
  const barOpacity = (game: engine.Game) => {
    const board = exports.Mechanisms({ level, painted: game.painted, cell: 32 });
    const [, [door]] = board.props.children as [Element[], Element[]];
    const sprite = (door!.type as Sprite)(door!.props);
    return (sprite.props.children as Element[])[0]!.props.opacity;
  };
  const first = requestMovement(level, createMovement(level), 'right');
  const pending = requestMovement(level, first, 'right');
  assert.equal(barOpacity(pending.game), 1);
  const crossing = finishMovement(level, pending, first.active!.id);
  assert.deepEqual(crossing.active?.path[0], { row: 0, col: 4 });
  assert.equal(barOpacity(crossing.game), 0);
  assert.equal(barOpacity(resetMovement(level, crossing, engine.undo(crossing.game)).game), 1);
  assert.equal(barOpacity(resetMovement(level, crossing).game), 1);
});
