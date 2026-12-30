/** Commit-time mechanisms share paint snapshots, deterministic buffered movement, and solver rules. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Level, commitSlide, complete, doorIsOpen, floorTiles, initialGame, slide, undo } from '../src/game/engine';
import { createMovement, finishMovement, requestMovement, resetMovement } from '../src/game/controls';
import { solve } from '../src/game/solver';
import { parseProgress, continueIndex, totalStars } from '../src/game/progression';
import { analyzeLevel } from '../scripts/level-tools/analysis';
import { levels } from '../src/game/levels';

const gate: Level = { id: 21, name: 'Commit first', grid: ['.....'], start: { row: 0, col: 0 },
  switches: [{ id: 'a', color: 'cyan', row: 0, col: 1 }],
  doors: [{ id: 'gate', switchId: 'a', orientation: 'vertical', row: 0, col: 3 }] };
test('crossing a switch cannot open a door mid-slide, but a buffered follow-up uses the committed activation', () => {
  const initial = createMovement(gate), moving = requestMovement(gate, initial, 'right');
  assert.deepEqual(moving.active!.path, [{ row: 0, col: 1 }, { row: 0, col: 2 }]);
  assert.equal(doorIsOpen(gate, gate.doors![0]!, moving.game.painted), false);
  const buffered = requestMovement(gate, moving, 'right');
  const next = finishMovement(gate, buffered, moving.active!.id);
  assert.equal(next.game.moves, 1); assert.equal(doorIsOpen(gate, gate.doors![0]!, next.game.painted), true);
  assert.deepEqual(next.active!.path, [{ row: 0, col: 3 }, { row: 0, col: 4 }]);
  assert.ok(!next.game.painted.includes('0,3')); assert.equal(complete(gate, next.game), false);
  const finished = finishMovement(gate, next, next.active!.id);
  assert.equal(complete(gate, finished.game), true); assert.equal(finished.game.painted.length, floorTiles(gate).length);
  assert.equal(finishMovement(gate, finished, moving.active!.id), finished);
});
test('Undo and Restart restore linked doors without losing paint/move consistency', () => {
  const initial = initialGame(gate), path = slide(gate, initial.position, 'right', initial.painted);
  const first = commitSlide(initial, path), restored = undo(first);
  assert.equal(doorIsOpen(gate, gate.doors![0]!, first.painted), true);
  assert.equal(doorIsOpen(gate, gate.doors![0]!, restored.painted), false); assert.deepEqual(restored, initial);
  const moving = requestMovement(gate, createMovement(gate, first), 'right');
  const restarted = resetMovement(gate, moving);
  assert.equal(doorIsOpen(gate, gate.doors![0]!, restarted.game.painted), false);
  assert.equal(finishMovement(gate, restarted, moving.active!.id), restarted);
});
test('one switch opens several doors; other switch groups stay independent and blocked paint never activates them', () => {
  const level: Level = { ...gate, grid: ['.......'], switches: [...gate.switches!, { id: 'b', color: 'amber', row: 0, col: 5 }],
    doors: [...gate.doors!, { id: 'second', switchId: 'a', orientation: 'vertical', row: 0, col: 4 },
      { id: 'third', switchId: 'b', orientation: 'vertical', row: 0, col: 6 }] };
  const first = commitSlide(initialGame(level), slide(level, level.start, 'right', ['0,0']));
  assert.deepEqual(level.doors!.map(door => doorIsOpen(level, door, first.painted)), [true, true, false]);
  const second = commitSlide(first, slide(level, first.position, 'right', first.painted));
  assert.deepEqual(second.position, { row: 0, col: 5 }); assert.ok(!second.painted.includes('0,6'));
  assert.deepEqual(level.doors!.map(door => doorIsOpen(level, door, second.painted)), [true, true, true]);
});
test('dynamic solver finds an exact shortest route and rejects a switch locked behind its own door', () => {
  assert.deepEqual(solve(gate), ['right', 'right']);
  const impossible: Level = { ...gate, switches: [{ id: 'a', color: 'cyan', row: 0, col: 4 }] };
  assert.equal(solve(impossible), null);
});
test('a completed 20-level save continues at 21 and retains every best and star', () => {
  const records = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i + 1, { bestMoves: i + 5, stars: 3 }]));
  const migrated = parseProgress(JSON.stringify({ version: 3, unlocked: 20, completed: Array.from({ length: 20 }, (_, i) => i + 1), finished: true, records }), 25);
  assert.equal(migrated.unlocked, 21); assert.equal(migrated.finished, false); assert.equal(continueIndex(migrated, 25), 20);
  assert.equal(totalStars(migrated), 60); assert.deepEqual(migrated.records, records);
});
test('an initially painted switch is already active and every new door tile remains part of the objective', () => {
  const level: Level = { ...gate, switches: [{ ...gate.switches![0]!, col: 0 }] };
  assert.equal(doorIsOpen(level, level.doors![0]!, initialGame(level).painted), true);
  assert.equal(slide(level, level.start, 'right').length, 4);
  for (const item of levels.slice(20)) for (const door of item.doors!) assert.ok(floorTiles(item).some(tile => tile.row === door.row && tile.col === door.col));
});
test('mechanism validation rejects orphaned links, invalid colors/orientations, overlap, and non-floor placements', () => {
  const candidate = { ...gate, focus: 'Paint before the door.', minimumMoves: 2 };
  assert.equal(analyzeLevel(candidate).status, 'valid');
  for (const invalid of [
    { ...candidate, switches: 'cyan' }, { ...candidate, switches: [null] },
    { ...candidate, switches: [{ ...gate.switches![0], color: 'green' }] },
    { ...candidate, switches: [...gate.switches!, { ...gate.switches![0], id: 'b', col: 2 }] },
    { ...candidate, doors: [{ ...gate.doors![0], switchId: 'missing' }] },
    { ...candidate, doors: [{ ...gate.doors![0], orientation: 'diagonal' }] },
    { ...candidate, doors: [{ ...gate.doors![0], col: 1 }] },
    { ...candidate, doors: [{ ...gate.doors![0], col: 0 }] },
    { ...candidate, doors: [{ ...gate.doors![0], row: 2 }] },
    { ...candidate, doors: [...gate.doors!, { ...gate.doors![0], col: 4 }] },
    { ...candidate, doors: [] },
  ]) assert.equal(analyzeLevel(invalid).status, 'invalid');
});
