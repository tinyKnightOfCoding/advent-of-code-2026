import { type Forest, parseForest, tree } from './forest.ts'

type Point = { x: number; y: number }

export function countSquaresInForest(raw: string): number {
  const forest = parseForest(raw)
  let squareCount = 0
  const maxSquareLength = Math.min(forest.height, forest.width)
  for (let top = 0; top < forest.height - 1; top++) { // top coordinate cannot be bottom row
    for (let left = 0; left < forest.width - 1; left++) { // left coordinate cannot be rightmost row
      const topLeft = { x: left, y: top }
      // short-circuit if not a tree
      if (!isTree(forest, topLeft)) continue
      for (let squareLength = 1; squareLength < maxSquareLength; squareLength++) {
        for (let rotation = 0; rotation < squareLength; rotation++) {
          const asl = squareLength - rotation
          const topRight = { x: left + asl, y: top + rotation}
          if (!isTree(forest, topRight)) continue
          const bottomRight = { x: topRight.x - rotation, y: topRight.y + asl }
          if (!isTree(forest, bottomRight)) continue
          const bottomLeft = { x: bottomRight.x - asl, y: bottomRight.y - rotation }
          if (!isTree(forest, bottomLeft)) continue
          squareCount++
        }
      }
    }
  }
  return squareCount
}

function isTree(forest: Forest, point: Point): boolean {
  if (point.x < 0 || point.x >= forest.width) return false
  if (point.y < 0 || point.y >= forest.height) return false
  return forest.cells[point.y]![point.x] === tree
}