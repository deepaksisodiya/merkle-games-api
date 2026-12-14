export function sortCards(cards: GameCard[], sortKey: SortKey): GameCard[] {
    const sortedCards = [...cards]

    if (sortKey === 'releaseDate') {
        return sortedCards.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    }

    return sortedCards.sort((a, b) => {
        if (a.averageRating === null && b.averageRating === null) return 0
        if (a.averageRating === null) return 1
        if (b.averageRating === null) return -1
        return b.averageRating - a.averageRating
    });
}