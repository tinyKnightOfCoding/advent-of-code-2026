import { describe, expect, test } from 'vitest'
import { countBarcodePrintingInstructions } from './part1.ts'


describe('day4.part1', () => {
  test.each([
    ['o??v???y', 5], ['??bg?v??', 4], ['??b?????', 1]
  ])('%s -> %i', (raw, count) => {

    expect(countBarcodePrintingInstructions(raw)).toEqual(count)
  })
})