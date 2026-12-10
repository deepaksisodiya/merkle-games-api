// games/by-date-range?from=2020-01-01&to=2023-12-31
export interface DateRangeResponse {
  ids: string[];
}

export type ImageType = 'Cover' | 'Screenshot' | 'Artwork'

export interface ApiImage {
  id: number
  image_url: string
  image_type: ImageType
}

export interface ApiGenre {
  id: number
  name: string
}

export interface ApiCompany {
  id: number
  name: string
}

export interface ApiReview {
  id: number
  rating: number
  review_text: string | null
  user: { id: number, username: string } | null
}

// games/51
export interface ApiGame {
  id: number;
  title: string;
  description: string | null;
  release_date: string;
  genre: ApiGenre | null;
  developer: ApiCompany | null;
  images: ApiImage[];
  reviews: ApiReview[];
}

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