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
  return joinOverlapping(points, pin, () => pin.width);
}

/**
 * One pin for each point, for when zooming in cannot separate them: those that
 * would overlap stand side by side, without covering any other pin.
 */
export function spreadPins<T extends Point>(points: T[], pin: Size): PinGroup<T>[] {
  return joinOverlapping(points, pin, (count) => count * pin.width).flatMap(({ x, y, members }) => {
    const first = x - (pin.width * (members.length - 1)) / 2;
    return [...members]
      .sort((a, b) => a.x - b.x)
      .map((member, index) => ({ x: first + index * pin.width, y, members: [member] }));
  });
}

function joinOverlapping<T extends Point>(
  points: T[],
  pin: Size,
  widthOf: (count: number) => number
): PinGroup<T>[] {
  const groups: PinGroup<T>[] = points.map((point) => ({
    x: point.x,
    y: point.y,
    members: [point],
  }));

  for (let i = 0; i < groups.length; i++) {
    const { x, y, members } = groups[i];
    const other = groups.findIndex(
      (group, j) =>
        j > i &&
        Math.abs(group.x - x) < (widthOf(group.members.length) + widthOf(members.length)) / 2 &&
        Math.abs(group.y - y) < pin.height
    );
    if (other === -1) continue;
    const joined = [...members, ...groups[other].members];
    groups.splice(other, 1);
    groups[i] = { ...meanPoint(joined), members: joined };
    // The group has moved, so it can now overlap one that was already checked.
    i = -1;
  }
  return groups;
}

function meanPoint(points: Point[]): Point {
  return {
    x: points.reduce((sum, { x }) => sum + x, 0) / points.length,
    y: points.reduce((sum, { y }) => sum + y, 0) / points.length,
  };
}
