import { describe, it, expect } from 'vitest'
import { sortCards } from '../../app/utils/sortCards'
import type { GameCard } from '../../app/types/game'

describe('sortCards', () => {
    it('sorts cards by relase date in newest to oldest order', () => {
        const cards: GameCard[] = [
            { id: 1, title: 'Game A', releaseDate: '2022-01-01', averageRating: 4.5, ratingsCount: 100, imageUrl: null, genre: null },
            { id: 2, title: 'Game B', releaseDate: '2023-01-01', averageRating: 4.0, ratingsCount: 50, imageUrl: null, genre: null },
            { id: 3, title: 'Game C', releaseDate: '2021-01-01', averageRating: 3.5, ratingsCount: 25, imageUrl: null, genre: null },
        ]
        const sortedCards = sortCards(cards, 'releaseDate');
        expect(sortedCards[0].title).toBe('Game B');
        expect(sortedCards[1].title).toBe('Game A');
        expect(sortedCards[2].title).toBe('Game C');
    })

    it('sorts cards by average rating in highest to lowest order', () => {
        const cards: GameCard[] = [
            { id: 1, title: 'Game A', releaseDate: '2022-01-01', averageRating: 4.5, ratingsCount: 100, imageUrl: null, genre: null },
            { id: 2, title: 'Game B', releaseDate: '2023-01-01', averageRating: 4.0, ratingsCount: 50, imageUrl: null, genre: null },
            { id: 3, title: 'Game C', releaseDate: '2021-01-01', averageRating: null, ratingsCount: 25, imageUrl: null, genre: null },
        ]
        const sortedCards = sortCards(cards, 'rating');
        expect(sortedCards[0].title).toBe('Game A');
        expect(sortedCards[1].title).toBe('Game B');
        expect(sortedCards[2].title).toBe('Game C');
    });
})