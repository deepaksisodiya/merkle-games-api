<script setup lang="ts">
import { fetchGameById } from '~/services/gameApi';
import { formatDate } from '~/utils/formatDate';
import { formatRating } from '~/utils/formatRating';
import { averageRating } from '~/utils/averageRating'

definePageMeta({
    validate: (route) => /^\d+$/.test(String(route.params.id))
})

const gameId = useRoute().params.id as string;
const id = Number(gameId);
const apiBase = useRuntimeConfig().public.apiBase;

const { data: game, pending, error } = await useAsyncData(`game-${id}`, async () => {
    return fetchGameById(apiBase, id);
})

const imageUrl = computed(() => {
    if (!game.value) return FALLBACK_IMAGE;
    const screenshots = game.value.images.filter((image) => image.image_type === 'Screenshot');
    return screenshots.length > 0 ? `${apiBase}${screenshots[0]?.image_url}` : FALLBACK_IMAGE;
})

const averageRatingData = computed(() => {
    if (!game.value) return '';
    const averageRatingData = averageRating(game.value.reviews);
    return formatRating(averageRatingData.average, averageRatingData.count);
})

function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (!target.src.endsWith(FALLBACK_IMAGE)) {
        target.src = FALLBACK_IMAGE;
    }
}

useHead({
    title: game.value ? `${game.value.title} - Merkle Games` : 'Game Details - Merkle Games',
})
</script>

<template>
    <div>
        <NuxtLink to="/" class="back-link">Back to home</NuxtLink>
        <p v-if="pending">Loading…</p>
        <p v-else-if="error">Sorry, this game could not be found</p>
        <article v-else-if="game">
            <h1>{{ game.title }}</h1>
            <div class="game-top">
                <img 
                :src="imageUrl" class="game-image" :alt="`Screenshot of ${game.title}`" width="800" height="450"
                    @error="onImageError">
                <div class="game-info">
                    <p><b>Developer:</b> {{ game.developer?.name ?? 'Unknown' }}</p>
                    <p><b>Genres:</b> {{ game.genre?.name ?? 'Unknown' }}</p>
                    <p><b>Released:</b> <time :datetime="game.release_date">{{ formatDate(game.release_date) }}</time>
                    </p>
                    <p><b>Average rating:</b> {{ averageRatingData }}</p>
                    <p><b>Description:</b> {{ game.description ?? 'No description available.' }}</p>
                </div>
            </div>

            <section class="game-reviews">
                <h2>Reviews</h2>
                <p v-if="game.reviews.length === 0">No reviews yet.</p>
                <ul v-else>
                    <li v-for="review in game.reviews" :key="review.id" class="review">
                        <strong>{{ review.user?.username ?? 'Anonymous' }}</strong> Rating: {{ review.rating }}
                        <p>{{ review.review_text ?? 'No comment provided.' }}</p>
                    </li>
                </ul>
            </section>
        </article>
    </div>
</template>

<style lang="scss" scoped>
img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: $radius-md;
    flex: 0 0 60%;
    min-width: 0;
}

.game-top {
    display: flex;
    gap: $spacing-xl;
    align-items: flex-start;

    @media (max-width: $breakpoint-tablet) {
        flex-direction: column;
    }
}

.back-link {
    color: $color-link;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
}

h1 {
    font-size: 28px;
}

.game-info {
    padding: $spacing-md;
    border: 1px solid $color-border;
    border-radius: $radius-md;

    p {
        margin: $spacing-sm 0;
        font-size: $font-size-sm;
    }
}

.game-reviews {
    margin-top: $spacing-xl;

    h2 {
        font-size: 22px;
        margin: 0 0 $spacing-md;
    }

    ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }
}

.review {
    border-bottom: 1px solid $color-border;
    padding: $spacing-sm 0;

    p {
        margin: $spacing-xs 0;
        font-size: $font-size-sm;
    }
}
</style>