<script setup lang="ts">
const { sortedGames, sortKey, pending, error } = await useHomeGames();

useHead({ title: 'Merkle Games' });
</script>

<template>
  <div>
    <p v-if="pending">Loading…</p>
    <p v-else-if="error">Something went wrong: {{ error.message }}</p>
    <template v-else-if="sortedGames">
      <div class="container">
        <h1>Games</h1>
        <SortSelect v-model="sortKey" />
      </div>

      <ul>
        <li v-for="sortedGame in sortedGames" :key="sortedGame.id">
          <GameCard :game="sortedGame" />
        </li>
      </ul>
    </template>
  </div>

</template>

<style lang="scss" scoped>
ul {
  display: flex;
  flex-wrap: wrap;
  gap: $grid-gap;
  list-style: none;
  padding: 0
}

li {
  flex: 0 0 calc((100% - 3 * #{$grid-gap}) / 4);

  @media (max-width: $breakpoint-tablet) {
    flex-basis: calc((100% - #{$grid-gap}) / 2);
  }

  @media (max-width: $breakpoint-mobile) {
    flex-basis: 100%;
  }
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>