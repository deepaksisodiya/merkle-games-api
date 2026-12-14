import { describe, it, expect } from 'vitest'
import { pickRandom } from '../../app/utils/pickRandom'

describe('pickRandom', () => {
  it('should reutrn empty array when count is 0', () => {
    const result = pickRandom([1, 2, 3], 0)
    expect(result).toEqual([])
  })

  it('should return the same array when count is same as lenght of array', () => {
    const ids = [1, 2, 3]
    const result = pickRandom(ids, ids.length)
    expect(result.sort()).toEqual(ids.sort())
  })

  it('should return a random numbers form the array', () => {
    const ids = [1, 2, 3, 4, 5]
    const count = 3
    const result = pickRandom(ids, count)
    expect(result.length).toBe(count)
    result.forEach(id => {
      expect(ids).toContain(id)
    })
  })
})