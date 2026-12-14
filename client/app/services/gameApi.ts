import type { DateRangeResponse, ApiGame, GameResponse } from '~/types/api'

export async function fetchGameIdsByDateRange(apiBase: string,from: string, to: string): Promise<number[]> {
  const response = await fetch(`${apiBase}/api/v1/games/by-date-range?from=${from}&to=${to}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch game IDs: ${response.statusText}`);
  }
  const data = await response.json() as DateRangeResponse;
  return data.ids;
}

export async function fetchGameById(apiBase: string, id: number): Promise<ApiGame> {
  const response = await fetch(`${apiBase}/api/v1/games/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch game with ID ${id}: ${response.statusText}`);
  }
  const data = await response.json() as GameResponse;
  return data.data;
}