<script setup lang="ts">
import { fetchGameIdsByDateRange, fetchGameById } from '~/services/gameApi';
import { pickRandom } from '~/utils/pickRandom';
import { toGameCard } from '~/utils/toGameCard';

const { data: games, pending, error } = await useAsyncData("gameIds", async () => {
  const apiBase = useRuntimeConfig().public.apiBase;
  const gameIds = await fetchGameIdsByDateRange(apiBase, "2015-01-01", "2017-12-31");
  const randomIds = pickRandom(gameIds, 15);
  const games = await Promise.all(randomIds.map(id => fetchGameById(apiBase, id)));
  return games.map(game => toGameCard(game, apiBase));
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
        <li v-for="game in games" :key="game.id">
          <article>
            <img v-if="game.imageUrl" :src="game.imageUrl" :alt="game.title" width="300" height="400" loading="lazy" />
          </article>
          <h2>{{ game.title }}</h2>
          <p>Rating: {{ game.averageRating }}</p>
          <p>Genre: {{ game.genre ?? 'Unknown' }}</p>
          <p>Released: {{ game.releaseDate ?? 'Unknown' }}</p>
        </li>
      </ul>
    </template>
  </main>
</template>