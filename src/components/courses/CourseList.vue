<script setup>
import { ref, computed, inject } from 'vue'
import CourseCard from './CourseCard.vue'
import BaseCard from '../ui/BaseCard.vue'
import BaseInput from '../ui/BaseInput.vue'
import { courses as initialCourses } from '../../data/courses.js'

/**
 * Курсы: поиск, сортировка, фильтр «только избранные», computed.
 */
const showToast = inject('showToast')

const courseList = ref(
  initialCourses.map((c) => ({ ...c, favorite: false })),
)

const searchQuery = ref('')
const sortBy = ref('title')
const onlyFavorites = ref(false)
const expandedId = ref(null)

const filteredCourses = computed(() => {
  let list = [...courseList.value]

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) || c.teacher.toLowerCase().includes(q),
    )
  }

  if (onlyFavorites.value) {
    list = list.filter((c) => c.favorite)
  }

  list.sort((a, b) => {
    if (sortBy.value === 'credits') return b.credits - a.credits
    if (sortBy.value === 'grade') return a.grade.localeCompare(b.grade)
    return a.title.localeCompare(b.title)
  })

  return list
})

const favoritesCount = computed(() => courseList.value.filter((c) => c.favorite).length)

function toggleFavorite(id) {
  const course = courseList.value.find((c) => c.id === id)
  if (course) {
    course.favorite = !course.favorite
    showToast?.(
      course.favorite ? `«${course.title}» в избранном` : 'Убрано из избранного',
      'info',
    )
  }
}

function toggleExpand(id) {
  expandedId.value = expandedId.value === id ? null : id
}
</script>

<template>
  <section>
    <h2 class="section-title">Мои курсы</h2>

    <BaseCard title="Фильтры и поиск">
      <div class="course-filters">
        <BaseInput
          v-model="searchQuery"
          label="Поиск"
          placeholder="Название или преподаватель..."
          hint="computed пересчитывает список при каждом вводе"
        />

        <label class="select-wrap">
          <span class="select-wrap__label">Сортировка</span>
          <select v-model="sortBy" class="select-wrap__field">
            <option value="title">По названию</option>
            <option value="credits">По кредитам</option>
            <option value="grade">По оценке</option>
          </select>
        </label>

        <label class="checkbox-wrap">
          <input v-model="onlyFavorites" type="checkbox" />
          Только избранные ({{ favoritesCount }})
        </label>
      </div>
    </BaseCard>

    <p class="results-hint">Найдено: {{ filteredCourses.length }}</p>

    <TransitionGroup v-if="filteredCourses.length" name="list" tag="ul" class="course-list">
      <CourseCard
        v-for="course in filteredCourses"
        :key="course.id"
        :course="course"
        :expanded="expandedId === course.id"
        @toggle-favorite="toggleFavorite"
        @toggle-expand="toggleExpand"
      />
    </TransitionGroup>

    <p v-else class="empty-hint">Ничего не найдено — измените фильтры.</p>
  </section>
</template>

<style scoped>
.course-filters {
  display: grid;
  gap: 0.75rem;
}

.select-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.select-wrap__label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.select-wrap__field {
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text);
}

.checkbox-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  cursor: pointer;
}

.results-hint {
  margin: 1rem 0 0.5rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.course-list {
  display: grid;
  gap: 0.75rem;
  padding: 0;
  margin: 0;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.25s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

.list-move {
  transition: transform 0.25s ease;
}
</style>
