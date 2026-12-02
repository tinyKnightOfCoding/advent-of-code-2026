const VALID_PATH_REGEX = /^[roygbv]+$/

export type Waypoint = 'r' | 'o' | 'y' | 'g' | 'b' | 'v'

export type Path = Waypoint[]

export const positions = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5
}

export function calculateDistance(path: string): number {
  const parsed = parsePath(path)
  return calculatePathDistance(parsed)
}

export function calculatePathDistance(path: Path): number {
  let distance = 0
  for (let i = 0; i < path.length - 1; i++) {
    const start = path[i]!
    const end = path[i + 1]!
    distance += calculateStepDistance(start, end)
  }
  return distance
}

export function calculateStepDistance(start: Waypoint, destination: Waypoint): number {
  if (start === destination) {
    return 6
  }
  const startPosition = positions[start]
  const destinationPosition = positions[destination]
  if (startPosition > destinationPosition) {
    return 6 - Math.abs(destinationPosition - startPosition)
  }
  return Math.abs(destinationPosition - startPosition)
}

export function parsePath(raw: string): Path {
  if (!VALID_PATH_REGEX.test(raw)) {
    throw new Error('Invalid path')
  }
  const path: Path = ['r'] // always start at r
  for (let i = 0; i < raw.length; i++) {
    path.push(raw[i]! as Waypoint)
  }
  return path
}
