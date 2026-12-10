import type { DateRangeResponse } from '~/types/api'

export async function fetchGameIdsByDateRange(from: string, to: string): Promise<number[]> {
  const config = useRuntimeConfig();
  const response = await fetch(`${config.public.apiBase}/api/v1/games/by-date-range?from=${from}&to=${to}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch game IDs: ${response.statusText}`);
  }
  const data: { ids: number[] } = await response.json() as DateRangeResponse;
  return data.ids;
}