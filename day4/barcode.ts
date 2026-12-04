const barcodeRegex = /^[roygbv?]+$/

export type BarcodeSymbol = 'r' | 'o' | 'y' | 'g' | 'b' | 'v' | '?'

export type Barcode = BarcodeSymbol[]

export function parseBarcode(raw: string): Barcode {
  if (!barcodeRegex.test(raw)) {
    throw new Error(`invalid barcode ${raw}`)
  }
  return [...raw] as Barcode
}