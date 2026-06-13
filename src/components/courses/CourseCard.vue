<script setup>
/**
 * Карточка курса: избранное, раскрытие деталей (v-show), динамические классы.
 */
defineProps({
  course: { type: Object, required: true },
  expanded: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-favorite', 'toggle-expand'])

const gradeClass = {
  отлично: 'grade--excellent',
  хорошо: 'grade--good',
  удовлетворительно: 'grade--ok',
}
</script>

<template>
  <li
    class="course-card"
    :class="{ 'course-card--favorite': course.favorite, 'course-card--expanded': expanded }"
  >
    <div class="course-card__head">
      <button
        type="button"
        class="course-card__star"
        :aria-pressed="course.favorite"
        @click.stop="emit('toggle-favorite', course.id)"
      >
        {{ course.favorite ? '★' : '☆' }}
      </button>
      <h3 class="course-card__title" @click="emit('toggle-expand', course.id)">
        {{ course.title }}
      </h3>
    </div>

    <p class="course-card__meta">Преподаватель: {{ course.teacher }}</p>

    <div v-show="expanded" class="course-card__details">
      <p>Кредиты: {{ course.credits }}</p>
      <p>Оценка: {{ course.grade }}</p>
      <p class="course-card__hint">v-show — блок скрыт через CSS, но остаётся в DOM</p>
    </div>

    <span v-show="!expanded" :class="['course-card__grade', gradeClass[course.grade]]">
      {{ course.grade }}
    </span>
  </li>
</template>

<style scoped>
.course-card {
  list-style: none;
  padding: 1rem;
  background: var(--color-bg);
  border-radius: 8px;
  border: 1px solid var(--color-border);
  transition: border-color 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.course-card--favorite {
  border-color: #f59e0b;
  box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.3);
}

.course-card--expanded {
  background: var(--color-surface);
}

.course-card__head {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.course-card__star {
  border: none;
  background: none;
  font-size: 1.25rem;
  cursor: pointer;
  color: #f59e0b;
  padding: 0;
  line-height: 1;
}

.course-card__title {
  font-size: 1rem;
  font-weight: 600;
  flex: 1;
}

.course-card__meta {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-top: 0.35rem;
  margin-left: 1.75rem;
}

.course-card__details {
  margin-top: 0.75rem;
  margin-left: 1.75rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.course-card__hint {
  font-size: 0.75rem;
  font-style: italic;
  margin-top: 0.5rem;
}

.course-card__grade {
  display: inline-block;
  margin-top: 0.5rem;
  margin-left: 1.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.grade--excellent {
  background: #dcfce7;
  color: #166534;
}

.grade--good {
  background: #dbeafe;
  color: #1e40af;
}

.grade--ok {
  background: #fef3c7;
  color: #92400e;
}
</style>
