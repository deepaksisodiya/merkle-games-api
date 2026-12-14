export function formatRating(averageRating: number | null, count: number) {
    if (averageRating === null) {
        return 'No ratings yet'
    }

    const label = count === 1 ? 'rating' : 'ratings';

    return `${averageRating.toFixed(1)} (${count} ${label})`
}