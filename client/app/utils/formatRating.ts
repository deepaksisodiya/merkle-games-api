export function formatRating(averageRating: number | null, count: number) {
    if (averageRating === null) {
        return 'No ratings yet'
    }
    return `${averageRating.toFixed(1)} (${count} ratings)`
}