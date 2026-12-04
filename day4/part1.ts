import { type Barcode, parseBarcode } from './barcode.ts'

export function countBarcodePrintingInstructions(raw: string) {
  return  raw.split('\n')
    .map(parseBarcode)
    .map(countInstructions)
    .reduce((prev, acc) => prev + acc, 0)
}

export function countInstructions(barcode: Barcode): number {
  outer: for (let length = 1; length < barcode.length; length++) {
    const buckets = [...Array(length)].map(() => new Set<string>())

    for (let i = 0; i < barcode.length; i++) {
      const symbol = barcode[i]!
      const bucket = buckets[i % length]!
      if (symbol === '?') continue
      bucket.add(symbol)
      if(bucket.size > 1) continue outer;
    }
    return length
  }
  return barcode.length
}