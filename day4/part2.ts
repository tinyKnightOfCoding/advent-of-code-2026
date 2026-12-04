import { type Barcode, parseBarcode } from './barcode.ts'

export function countBarcodePrintingInstructions(raw: string) {
  const withoutNewlines = raw.replaceAll(/\s+/g, '')
  const barcode = parseBarcode(withoutNewlines)
  return countInstructions(barcode)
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