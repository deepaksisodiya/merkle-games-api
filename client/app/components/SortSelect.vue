<script setup lang="ts">
import type { SortKey } from '~/types/game';

const sortKey = defineModel<SortKey>({ required: true });
</script>

<template>
    <div>
        <label for="sorting">Sort by</label>
        <select id="sorting" v-model="sortKey">
            <option value="rating">Rating</option>
            <option value="releaseDate">Release Date</option>
        </select>
    </div>
</template>

<style lang="scss" scoped>
label {
    font-size: 1rem;
    margin-right: $spacing-sm;
}

select {
    font-size: 1rem;
    padding: $spacing-sm;
    border: 1px solid $color-border;
    border-radius: $radius-md;
    cursor: pointer;
}
</style>
