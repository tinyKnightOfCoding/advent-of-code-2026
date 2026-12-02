import { describe, expect, test } from 'vitest'
import { calculateDistance } from './part2.ts'

describe('day2.part2', () => {
  test.each([
    ['vrvbvg', 33],
    ['groovyyoyo', 55],
    ['roygbvroygbvroygbv', 103],
  ])('%s -> %i', (path, distance) => {
    expect(calculateDistance(path)).toEqual(distance)
  })
})