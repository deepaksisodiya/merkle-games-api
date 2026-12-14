import type { ApiGame } from '~/types/api'
import type { GameCard } from '~/types/game'
import { averageRating } from './averageRating'
import { coverImageUrl } from './coverImageUrl'

export function toGameCard(game: ApiGame, apiBase: string): GameCard {
    const imageUrl = coverImageUrl(game.images, apiBase);
    const averageRatingData = averageRating(game.reviews);

    return {
        id: game.id,
        title: game.title,
        imageUrl: imageUrl,
        releaseDate: game.release_date,
        averageRating: averageRatingData.average,
        ratingsCount: averageRatingData.count,
        genre: game.genre?.name ?? null
    };
}