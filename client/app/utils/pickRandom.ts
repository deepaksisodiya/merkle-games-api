export function pickRandom(ids: number[], count: number): number[] {
    const remaining = [...ids];
    const results: number[] = [];

    for (let i = 0; i < count && remaining.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * remaining.length);
        results.push(remaining[randomIndex]!);
        remaining.splice(randomIndex, 1);
    }

    return results;
}