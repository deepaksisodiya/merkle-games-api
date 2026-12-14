<script setup lang="ts">
import { formatDate } from '~/utils/formatDate';
import { formatRating } from '~/utils/formatRating';

function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (!target.src.endsWith(FALLBACK_IMAGE)) {
        target.src = FALLBACK_IMAGE;
    }
}

defineProps<{
    game: GameCard;
}>();

</script>

<template>
    <article class="card">
        <NuxtLink :to="`/games/${game.id}`" class="game-link">
            <img :src="game.imageUrl ?? FALLBACK_IMAGE" :alt="`cover for ${game.title}`" width="300" height="400"
                loading="lazy" @error="onImageError">
            <div class="game-info">
                <h2>
                    {{ game.title }}
                </h2>
                <p>Rating: {{ formatRating(game.averageRating, game.ratingsCount) }}</p>
                <p>Genre: {{ game.genre ?? 'Unknown' }}</p>
                <p>Released: <time :datetime="game.releaseDate">{{ formatDate(game.releaseDate) }}</time></p>
            </div>

        </NuxtLink>
    </article>
</template>

<style lang="scss" scoped>
img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: $radius-md;
    aspect-ratio: 4 / 3;
    object-fit: cover;
}

h2 {
    font-size: 1rem;
    margin-top: 0;
}

p {
    font-size: 1rem;
    margin-top: $spacing-sm;
    margin-bottom: $spacing-sm;
}

.card {
    border: 1px solid $color-border;
    border-radius: $radius-md;
    overflow: hidden;

    &:focus-within {
        outline: 2px solid $color-link;
        outline-offset: 2px;
    }
}

.game-link {
    display: block;
    text-decoration: none;
    color: inherit;
}

.game-info {
    padding: $spacing-md;
}
</style>