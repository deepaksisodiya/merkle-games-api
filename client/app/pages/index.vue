<script setup lang="ts">
import { fetchGameIdsByDateRange } from '~/services/gameApi';

const { data: ids, pending, error } = await useAsyncData("gameIds", async () => {
    const gameIds = await fetchGameIdsByDateRange("2015-01-01", "2017-12-31");
    return gameIds;
});
</script>

<template>
  <main>
    <h1>Games 2015–2017</h1>

    <p v-if="pending">Loading…</p>

    <p v-else-if="error">Something went wrong: {{ error.message }}</p>

    <template v-else-if="ids">
      <p>Found {{ ids.length }} games</p>
      <ul>
        <li v-for="id in ids" :key="id">{{ id }}</li>
      </ul>
    </template>
  </main>
</template>