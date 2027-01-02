import { describe, expect, it } from 'vitest';
import { groupPins, spreadPins } from './pin-groups';

const pin = { width: 60, height: 70 };
const names = (groups: { members: { name: string }[] }[]) =>
  groups.map(({ members }) => members.map(({ name }) => name).join('+'));

describe('groupPins', () => {
  it('keeps far pins apart, also when they only touch', () => {
    const points = [
      { name: 'a', x: 0, y: 0 },
      { name: 'b', x: 60, y: 0 },
      { name: 'c', x: 0, y: 70 },
    ];
    expect(names(groupPins(points, pin))).toEqual(['a', 'b', 'c']);
  });

  it('joins near and identical pins at the mean of their points', () => {
    const [group, ...rest] = groupPins(
      [
        { name: 'a', x: 0, y: 0 },
        { name: 'b', x: 30, y: 30 },
        { name: 'c', x: 30, y: 30 },
      ],
      pin
    );
    expect(rest).toEqual([]);
    expect(group).toMatchObject({ x: 20, y: 20 });
  });

  it('joins a pin that overlaps only after another group has moved', () => {
    const points = [
      { name: 'c', x: 62, y: -12 },
      { name: 'a', x: 0, y: 0 },
      { name: 'b', x: 50, y: 60 },
    ];
    expect(groupPins(points.slice(0, 2), pin)).toHaveLength(2);
    expect(groupPins([points[0], points[2]], pin)).toHaveLength(2);
    expect(groupPins(points, pin)).toHaveLength(1);
  });
});

describe('spreadPins', () => {
  it('puts identical points side by side around their position', () => {
    const points = [
      { name: 'a', x: 100, y: 5 },
      { name: 'b', x: 100, y: 5 },
    ];
    expect(spreadPins(points, pin).map(({ x, y }) => [x, y])).toEqual([
      [70, 5],
      [130, 5],
    ]);
  });

  it('leaves far pins where they are', () => {
    const points = [
      { name: 'a', x: 7, y: 5 },
      { name: 'b', x: 7, y: 200 },
    ];
    expect(spreadPins(points, pin).map(({ x, y }) => [x, y])).toEqual([
      [7, 5],
      [7, 200],
    ]);
  });

  it('does not cover a near pin that overlaps none of the points', () => {
    const points = [
      { name: 'a', x: 0, y: 0 },
      { name: 'b', x: 0, y: 0 },
      { name: 'c', x: 0, y: 0 },
      { name: 'd', x: 65, y: 0 },
    ];
    const spread = spreadPins(points, pin);
    expect(names(spread)).toEqual(['a', 'b', 'c', 'd']);
    const xs = spread.map(({ x }) => x);
    expect(xs.slice(1).map((x, index) => x - xs[index])).toEqual([60, 60, 60]);
  });
});
