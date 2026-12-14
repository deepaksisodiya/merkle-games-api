<template>
    <div>
        <header>
            <NuxtLink class="site-link" to="/">Merkle Games</NuxtLink>
        </header>
        <main>
            <slot />
        </main>
    </div>
</template>

<style lang="scss" scoped>
main {
  max-width: $container-max-width;
  margin: 0 auto;
  padding: $spacing-lg;
}

header {
    background-color: $color-header-bg;
    padding: $spacing-lg;
}

.site-link {
    font-size: 24px;
    text-decoration: none;
    font-weight: 400;
    color: $color-white;
}
</style>