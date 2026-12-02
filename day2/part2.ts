import { calculatePathDistance, parsePath, type Path, type Waypoint } from './part1.ts'

export function calculateDistance(path: string): number {
  const parsed = parsePath(path)
  const rearranged = rearrangePath(parsed)
  return calculatePathDistance(rearranged)
}

// order r, v, b, g, y, o
function rearrangePath(path: Path): Path {
  const counted = countWaypoints(path)
  return [
    ...times('r', counted['r']),
    ...times('v', counted['v']),
    ...times('b', counted['b']),
    ...times('g', counted['g']),
    ...times('y', counted['y']),
    ...times('o', counted['o']),
  ]
}

function countWaypoints(path: Path): Record<Waypoint, number> {
  const result: Record<Waypoint, number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0
  }
  for (let i = 0; i < path.length; i++) {
    const waypoint = path[i]!
    result[waypoint] = result[waypoint] + 1
  }
  return result
}

function times(waypoint: Waypoint, multiplicator: number): Path {
  const result: Path = []
  for(let i = 0; i < multiplicator; i++) {
    result.push(waypoint)
  }
  return result
}