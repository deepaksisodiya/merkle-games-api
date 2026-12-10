<script setup lang="ts">
import { fetchGameIdsByDateRange, fetchGameById } from '~/services/gameApi';
import { pickRandom } from '~/utils/pickRandom';

const { data: games, pending, error } = await useAsyncData("gameIds", async () => {
    const apiBase = useRuntimeConfig().public.apiBase;
    const gameIds = await fetchGameIdsByDateRange(apiBase, "2015-01-01", "2017-12-31");
    const randomIds = pickRandom(gameIds, 15);
    const games = await Promise.all(randomIds.map(id => fetchGameById(apiBase, id)));
    return games;
});
</script>

<template>
  <main>
    <h1>Games 2015–2017</h1>

    <p v-if="pending">Loading…</p>

    <p v-else-if="error">Something went wrong: {{ error.message }}</p>

    <template v-else-if="games">
      <p>Found {{ games.length }} games</p>
      <ul>
        <li v-for="game in games" :key="game.id">{{ game.title }}</li>
      </ul>
    </template>
  </main>
</template>