<script setup>
import { ref, computed, inject } from 'vue'
import TaskRow from './TaskRow.vue'
import BaseCard from '../ui/BaseCard.vue'
import BaseInput from '../ui/BaseInput.vue'
import BaseButton from '../ui/BaseButton.vue'
import ProgressBar from '../ui/ProgressBar.vue'
import { courses as courseOptions } from '../../data/courses.js'

/**
 * Задания через inject('tasks') — одно состояние на всё приложение.
 */
const {
  tasks,
  completedCount,
  progressPercent,
  addTask,
  removeTask,
  toggleTask,
  markAllDone,
  clearCompleted,
} = inject('tasks')

const showToast = inject('showToast')

const filter = ref('all')
const newTitle = ref('')
const newCourse = ref(courseOptions[0]?.title ?? '')
const newDeadline = ref('')

const filteredTasks = computed(() => {
  if (filter.value === 'active') return tasks.value.filter((t) => !t.done)
  if (filter.value === 'done') return tasks.value.filter((t) => t.done)
  return tasks.value
})

const filterTabs = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'done', label: 'Выполненные' },
]

function submitTask() {
  if (!newTitle.value.trim()) {
    showToast?.('Введите название задания', 'warning')
    return
  }
  addTask({
    title: newTitle.value,
    course: newCourse.value,
    deadline: newDeadline.value || '2026-12-31',
  })
  newTitle.value = ''
  showToast?.('Задание добавлено', 'success')
}

function onDelete(id) {
  removeTask(id)
  showToast?.('Задание удалено', 'info')
}

function onMarkAll() {
  markAllDone()
  showToast?.('Все задания отмечены выполненными', 'success')
}

function onClearDone() {
  const n = completedCount.value
  clearCompleted()
  showToast?.(`Удалено выполненных: ${n}`, 'info')
}
</script>

<template>
  <section>
    <h2 class="section-title">Задания</h2>

    <BaseCard>
      <ProgressBar :percent="progressPercent" label="Прогресс по заданиям" />
      <p class="tasks-summary">
        Выполнено: <strong>{{ completedCount }}</strong> из {{ tasks.length }}
      </p>
      <div class="tasks-bulk">
        <BaseButton variant="ghost" @click="onMarkAll">Отметить все</BaseButton>
        <BaseButton variant="ghost" @click="onClearDone">Очистить выполненные</BaseButton>
      </div>
    </BaseCard>

    <BaseCard title="Добавить задание" class="task-form-card">
      <form class="task-form" @submit.prevent="submitTask">
        <BaseInput v-model="newTitle" label="Название" placeholder="Например: Лабораторная №3" />
        <label class="select-wrap">
          <span class="select-wrap__label">Курс</span>
          <select v-model="newCourse" class="select-wrap__field">
            <option v-for="c in courseOptions" :key="c.id" :value="c.title">
              {{ c.title }}
            </option>
          </select>
        </label>
        <BaseInput v-model="newDeadline" label="Дедлайн" type="date" />
        <BaseButton type="submit" variant="primary">Добавить задание</BaseButton>
      </form>
    </BaseCard>

    <div class="filter-tabs" role="tablist">
      <BaseButton
        v-for="tab in filterTabs"
        :key="tab.id"
        :variant="filter === tab.id ? 'primary' : 'ghost'"
        @click="filter = tab.id"
      >
        {{ tab.label }}
      </BaseButton>
    </div>

    <TransitionGroup name="list" tag="ul" class="task-list">
      <TaskRow
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
        @toggle="toggleTask"
        @delete="onDelete"
      />
    </TransitionGroup>

    <p v-if="!filteredTasks.length" class="empty-hint">В этой категории заданий нет.</p>
  </section>
</template>

<style scoped>
.tasks-summary {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin-top: 0.75rem;
}

.tasks-bulk {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.task-form-card {
  margin-top: 1rem;
}

.task-form {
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

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0 0.75rem;
}

.task-list {
  display: grid;
  gap: 0.5rem;
  padding: 0;
  margin: 0;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.list-move {
  transition: transform 0.3s ease;
}
</style>
