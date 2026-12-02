import { describe, expect, test } from 'vitest'
import { calculateDistance } from './part1.ts'

describe('day2.part1', () => {
  test.each([
    ['roygbv', 11],
    ['vbgyor', 30],
    ['vvvvvv', 35],
    ['r', 6],
    ['o', 1],
    ['or', 6],
    ['yr', 6],
  ])('%s -> %i', (path, distance) => {
    expect(calculateDistance(path)).toEqual(distance)
  })
})