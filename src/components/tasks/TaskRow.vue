<script setup>
import { computed } from 'vue'
import BaseButton from '../ui/BaseButton.vue'

const props = defineProps({
  task: { type: Object, required: true },
})

const emit = defineEmits(['toggle', 'delete'])

const isDone = computed({
  get: () => props.task.done,
  set: () => emit('toggle', props.task.id),
})

/** Динамический класс по срочности дедлайна */
const urgencyClass = computed(() => {
  if (props.task.done) return ''
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const deadline = new Date(props.task.deadline)
  const diff = (deadline - today) / (1000 * 60 * 60 * 24)
  if (diff < 0) return 'task-row--overdue'
  if (diff <= 3) return 'task-row--soon'
  return ''
})
</script>

<template>
  <li class="task-row" :class="[{ 'task-row--done': task.done }, urgencyClass]">
    <label class="task-row__label">
      <input v-model="isDone" type="checkbox" class="task-row__checkbox" />
      <span class="task-row__title">{{ task.title }}</span>
    </label>
    <p class="task-row__meta">{{ task.course }} · до {{ task.deadline }}</p>
    <BaseButton variant="danger" class="task-row__delete" @click="emit('delete', task.id)">
      Удалить
    </BaseButton>
  </li>
</template>

<style scoped>
.task-row {
  list-style: none;
  padding: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  position: relative;
}

.task-row--done .task-row__title {
  text-decoration: line-through;
  color: var(--color-text-muted);
}

.task-row--soon {
  border-left: 4px solid #f59e0b;
}

.task-row--overdue {
  border-left: 4px solid #ef4444;
  background: #fef2f2;
}

.task-row__label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  padding-right: 5rem;
}

.task-row__checkbox {
  width: 1.1rem;
  height: 1.1rem;
  accent-color: var(--color-primary);
}

.task-row__title {
  font-weight: 500;
}

.task-row__meta {
  margin-top: 0.35rem;
  margin-left: 1.85rem;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.task-row__delete {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.25rem 0.5rem !important;
  font-size: 0.75rem !important;
}
</style>
