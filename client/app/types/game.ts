// Game Card interface for displaying game information in a card format
export interface GameCard {
  id: number
  title: string
  imageUrl: string | null
  releaseDate: string
  averageRating: number | null
  ratingsCount: number
  genre: string | null
}

export type SortKey = 'rating' | 'releaseDate'