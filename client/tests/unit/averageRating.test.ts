import { describe, it, expect } from 'vitest'
import { averageRating } from '../../app/utils/averageRating'


describe('averageRating', () => {
    it('return the average and count for multiple reviews', () => {
        const reviews = [
            { id: 1, rating: 4 },
            { id: 2, rating: 2 },
            { id: 3, rating: 3 }
        ]
        const result = averageRating(reviews)
        expect(result).toEqual({ average: 3, count: 3 })
    })

    it('return null when no reviews are provided', () => {
        const result = averageRating([])
        expect(result).toEqual({ average: null, count: 0 })
    })
})