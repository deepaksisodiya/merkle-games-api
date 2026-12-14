import { fetchGameIdsByDateRange, fetchGameById } from '~/services/gameApi';
import { pickRandom } from '~/utils/pickRandom';
import { toGameCard } from '~/utils/toGameCard';
import { sortCards } from '~/utils/sortCards';


export async function useHomeGames() {
    const apiBase = useRuntimeConfig().public.apiBase;

    const { data: games, pending, error } = await useAsyncData("homeGames", async () => {
        const gameIds = await fetchGameIdsByDateRange(apiBase, RELEASE_DATE_FROM, RELEASE_DATE_TO);
        const randomIds = pickRandom(gameIds, HOME_GAME_COUNT);
        const apiGames = await Promise.all(randomIds.map(id => fetchGameById(apiBase, id)));
        return apiGames.map(apiGame => toGameCard(apiGame, apiBase));
    });

    const sortKey = ref(DEFAULT_SORT_KEY);

    const sortedGames = computed(() => {
        if (!games.value) return [];
        return sortCards(games.value, sortKey.value);
    })

    return { sortedGames, sortKey, pending, error };
}