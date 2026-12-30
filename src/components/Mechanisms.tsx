/** Small Skia state transitions sit above paint and below the ball; no per-frame React/game-state updates. */
import { memo, useEffect, useMemo } from 'react';
import { Circle, Group, Image, RoundedRect, Skia, useImage } from '@shopify/react-native-skia';
import { ReduceMotion, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated';
import { Door, Level, MechanismColor, Point, doorIsOpen, key } from '../game/engine';
import { mechanismColors, mechanismImages } from '../mechanismAssets';
import { mechanismRect, openDoorPosts } from './mechanismGeometry';

/** Shared canvas dimensions keep inactive/active sprites aligned through activation and Undo. */
function Sprite({ point, color, on, cell, orientation }: { point: Point; color: MechanismColor; on: boolean; cell: number; orientation?: Door['orientation'] }) {
  const assets = mechanismImages[color], rect = mechanismRect(point, cell, orientation);
  const before = useImage(orientation ? assets[orientation].closed : assets.inactive);
  const after = useImage(orientation ? assets[orientation].open : assets.active);
  const reveal = useSharedValue(on ? 1 : 0);
  useEffect(() => { reveal.value = withTiming(on ? 1 : 0, { duration: 240, reduceMotion: ReduceMotion.System }); }, [on, reveal]);
  const inactiveOpacity = useDerivedValue(() => 1 - reveal.value);
  // A buffered slide uses the committed snapshot immediately, so its bar must clear on the same render.
  const closedOpacity = orientation ? Number(!on) : inactiveOpacity;
  const activeOpacity = useDerivedValue(() => reveal.value);
  const ringOpacity = useDerivedValue(() => on ? 4 * reveal.value * (1 - reveal.value) * 0.65 : 0);
  const ringRadius = useDerivedValue(() => cell * (0.25 + reveal.value * 0.27));
  const posts = useMemo(() => {
    if (!orientation) return undefined;
    const builder = Skia.PathBuilder.Make();
    for (const post of openDoorPosts(rect, orientation)) builder.addRect(post);
    return builder.detach();
  }, [rect.x, rect.y, rect.width, rect.height, orientation]);
  return <Group>
    <Group opacity={closedOpacity}>{before ? <Image image={before} {...rect} fit="fill" />
      : <RoundedRect {...rect} r={cell * 0.06} color={mechanismColors[color]} />}</Group>
    <Group opacity={activeOpacity} clip={posts}>{after ? <Image image={after} {...rect} fit="fill" />
      : <RoundedRect {...rect} r={cell * 0.06} color={mechanismColors[color]} />}</Group>
    <Circle cx={(point.col + 0.5) * cell} cy={(point.row + 0.5) * cell} r={ringRadius}
      style="stroke" strokeWidth={cell * 0.035} color={mechanismColors[color]} opacity={ringOpacity} />
  </Group>;
}

export const Mechanisms = memo(function Mechanisms({ level, painted, cell }: { level: Level; painted: readonly string[]; cell: number }) {
  return <Group>
    {(level.switches ?? []).map(item => <Sprite key={'s-' + item.id} point={item} color={item.color} on={painted.includes(key(item))} cell={cell} />)}
    {(level.doors ?? []).map(door => {
      const linked = level.switches!.find(item => item.id === door.switchId)!;
      return <Sprite key={'d-' + door.id} point={door} color={linked.color} on={doorIsOpen(level, door, painted)} cell={cell} orientation={door.orientation} />;
    })}
  </Group>;
});
