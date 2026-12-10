import type { ApiReview } from '~/types/api'

export function averageRating(reviews: ApiReview[]) {
    const count = reviews.length;
    if (count === 0) {
        return { average: null, count: 0 };
    }

    let total = 0;
    for (const review of reviews) {
        total += review.rating;
    }

    const average = total / count;

    return { average, count };
}