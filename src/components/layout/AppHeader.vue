<script setup>
/**
 * Шапка сайта — статичный блок с названием приложения.
 * Не содержит логики, только разметка (presentational component).
 */
</script>

<template>
  <header class="header">
    <div class="header__brand">
      <span class="header__icon" aria-hidden="true">🎓</span>
      <div>
        <h1 class="header__title">Портал студента</h1>
        <p class="header__subtitle">Учебное Vue-приложение для начинающих</p>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header__icon {
  font-size: 2.5rem;
}

.header__title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text);
}

.header__subtitle {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}
</style>
