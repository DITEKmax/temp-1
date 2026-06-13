<script setup>
import { inject, computed } from 'vue'
import BaseButton from '../ui/BaseButton.vue'

defineProps({
  activeTab: { type: String, required: true },
})

const emit = defineEmits(['change-tab'])

/** inject — счётчик активных заданий без передачи props через все уровни */
const tasksStore = inject('tasks')

const tabs = [
  { id: 'profile', label: 'Профиль' },
  { id: 'courses', label: 'Курсы' },
  { id: 'tasks', label: 'Задания', badge: true },
  { id: 'schedule', label: 'Расписание' },
  { id: 'notes', label: 'Заметки' },
]

const pendingCount = computed(() => tasksStore?.pendingCount?.value ?? 0)

function selectTab(tabId) {
  emit('change-tab', tabId)
}
</script>

<template>
  <nav class="nav" aria-label="Разделы приложения">
    <BaseButton
      v-for="tab in tabs"
      :key="tab.id"
      :variant="activeTab === tab.id ? 'primary' : 'ghost'"
      class="nav__btn"
      @click="selectTab(tab.id)"
    >
      {{ tab.label }}
      <span v-if="tab.badge && pendingCount > 0" class="nav__badge">{{ pendingCount }}</span>
    </BaseButton>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.nav__btn {
  position: relative;
}

.nav__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  margin-left: 0.35rem;
  padding: 0 0.35rem;
  font-size: 0.7rem;
  font-weight: 700;
  background: #ef4444;
  color: white;
  border-radius: 999px;
}
</style>
