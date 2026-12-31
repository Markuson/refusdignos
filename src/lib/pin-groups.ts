export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface PinGroup<T> extends Point {
  members: T[];
}

/**
 * Joins the points whose pins would overlap, each group at the mean of its
 * points, until no two pins overlap. Points and sizes are in screen pixels.
 */
export function groupPins<T extends Point>(points: T[], pin: Size): PinGroup<T>[] {
  const groups: PinGroup<T>[] = points.map((point) => ({
    x: point.x,
    y: point.y,
    members: [point],
  }));

  for (let i = 0; i < groups.length; i++) {
    const other = groups.findIndex(
      ({ x, y }, j) =>
        j > i && Math.abs(x - groups[i].x) < pin.width && Math.abs(y - groups[i].y) < pin.height
    );
    if (other === -1) continue;
    const members = [...groups[i].members, ...groups[other].members];
    groups.splice(other, 1);
    groups[i] = { ...meanPoint(members), members };
    // The group has moved, so it can now overlap one that was already checked.
    i = -1;
  }
  return groups;
}

/** Splits a group into single pins side by side, for when zooming in cannot separate them. */
export function spreadGroup<T extends Point>(group: PinGroup<T>, width: number): PinGroup<T>[] {
  const first = group.x - (width * (group.members.length - 1)) / 2;
  return [...group.members]
    .sort((a, b) => a.x - b.x)
    .map((member, index) => ({
      x: first + index * width,
      y: group.y,
      members: [member],
    }));
}

function meanPoint(points: Point[]): Point {
  return {
    x: points.reduce((sum, { x }) => sum + x, 0) / points.length,
    y: points.reduce((sum, { y }) => sum + y, 0) / points.length,
  };
}
