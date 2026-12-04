import { parseForest, tree } from './forest.ts'

export function countSquaresInForest(raw: string): number {
  const forest = parseForest(raw)
  const maxSquareLength = Math.min(forest.width, forest.height)
  let squareCount = 0
  for (let squareLength = 1; squareLength <= maxSquareLength; squareLength++) {
    for (let top = 0; top < forest.height - squareLength; top++) {
      for (let left = 0; left < forest.width - squareLength; left++) {
        const topLeft = forest.cells[top]![left]!
        const topRight = forest.cells[top]![left + squareLength]!
        const bottomLeft = forest.cells[top + squareLength]![left]!
        const bottomRight = forest.cells[top + squareLength]![left + squareLength]!
        if (topLeft === tree && topRight === tree && bottomLeft === tree && bottomRight === tree) {
          squareCount++
        }
      }
    }
  }
  return squareCount
}