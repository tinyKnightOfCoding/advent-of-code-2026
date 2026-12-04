export const tree = '#'

export type Tree = typeof tree

export const ground = '.'

export type Ground = typeof ground

export type Cell = Ground | Tree

export type Forest = { cells: Cell[][], width: number, height: number }

const validCharacters = new RegExp(`^[${tree}${ground}\n]+$`)

export function parseForest(raw: string): Forest {
  if (!validCharacters.test(raw)) {
    throw new Error(`Unexpected characters`)
  }
  const lines = raw.trim().split('\n')
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i]!.length !== lines[i + 1]!.length) {
      throw new Error(`Different line lengths`)
    }
  }
  const width = lines[0]!.length
  const height = lines.length
  const cells = lines.map(line => [...line] as Cell[])
  return {cells, width, height}
}