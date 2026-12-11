<script setup lang="ts">
import { fetchGameIdsByDateRange, fetchGameById } from '~/services/gameApi';
import { pickRandom } from '~/utils/pickRandom';
import { formatDate } from '~/utils/formatDate';
import { toGameCard } from '~/utils/toGameCard';
import { formatRating } from '~/utils/formatRating';

const { data: games, pending, error } = await useAsyncData("homeGames", async () => {
  const apiBase = useRuntimeConfig().public.apiBase;
  const gameIds = await fetchGameIdsByDateRange(apiBase, "2015-01-01", "2017-12-31");
  const randomIds = pickRandom(gameIds, 15);
  const games = await Promise.all(randomIds.map(id => fetchGameById(apiBase, id)));
  return games.map(game => toGameCard(game, apiBase));
});

const FALLBACK_IMAGE = "/images/game-fallback.svg";

function onImageError(event: Event) {
  const target = event.target as HTMLImageElement;
  if (!target.src.endsWith(FALLBACK_IMAGE)) {
    target.src = FALLBACK_IMAGE;
  }
}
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
            <img :src="game.imageUrl ?? FALLBACK_IMAGE" :alt="`cover for ${game.title}`" width="300" height="400"
              loading="lazy" @error="onImageError" />
          </article>
          <h2>{{ game.title }}</h2>
          <p>Rating: {{ formatRating(game.averageRating, game.ratingsCount) }}</p>
          <p>Genre: {{ game.genre ?? 'Unknown' }}</p>

          <p>Released: <time :datetime="game.releaseDate">{{ formatDate(game.releaseDate) }}</time></p>
        </li>
      </ul>
    </template>
  </main>
</template>

<style lang="scss" scoped>
main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}


ul {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  list-style: none;
  padding: 0
}

li {
  flex: 0 0 calc((100% - 3 * 1.5rem) / 4);

  @media (max-width: 1023px) {
    flex-basis: calc((100% - 1.5rem) / 2);
  }

  @media (max-width: 639px) {
    flex-basis: 100%;
  }
}

img {
  display: block;
  width: 100%;
  height: auto;
}

h2 {
  font-size: 1rem;
}

p {
  font-size: 1rem;
  line-height: 0.5rem;
}
</style>