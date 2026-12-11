import { describe, it, expect } from 'vitest'
import { formatDate } from '../../app/utils/formatDate'

describe('formatDate', () => {
  it('format the date string to day, short month and year', () => {
    expect(formatDate('2017-04-22')).toBe('22 Apr 2017')
  })
})