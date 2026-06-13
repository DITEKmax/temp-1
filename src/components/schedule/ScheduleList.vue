<script setup>
import { ref, computed } from 'vue'
import ScheduleRow from './ScheduleRow.vue'
import BaseButton from '../ui/BaseButton.vue'
import { schedule } from '../../data/schedule.js'

/**
 * Расписание с фильтром по дню недели (кнопки + computed).
 */
const days = ['Все', ...new Set(schedule.map((s) => s.day))]
const selectedDay = ref('Все')

const filteredSchedule = computed(() => {
  if (selectedDay.value === 'Все') return schedule
  return schedule.filter((item) => item.day === selectedDay.value)
})

/** template ref — доступ к DOM-элементу таблицы (демонстрация ref на элементе) */
const tableRef = ref(null)

function scrollToTable() {
  tableRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section>
    <h2 class="section-title">Расписание</h2>

    <div class="day-filters">
      <BaseButton
        v-for="day in days"
        :key="day"
        :variant="selectedDay === day ? 'primary' : 'ghost'"
        @click="selectedDay = day"
      >
        {{ day }}
      </BaseButton>
      <BaseButton variant="ghost" @click="scrollToTable">↓ К таблице</BaseButton>
    </div>

    <div ref="tableRef" class="table-wrap">
      <table class="schedule-table">
        <thead>
          <tr>
            <th>День</th>
            <th>Время</th>
            <th>Предмет</th>
            <th>Аудитория</th>
          </tr>
        </thead>
        <tbody>
          <ScheduleRow
            v-for="item in filteredSchedule"
            :key="item.id"
            :item="item"
            :highlight="selectedDay !== 'Все'"
          />
        </tbody>
      </table>
    </div>

    <p v-if="!filteredSchedule.length" class="empty-hint">На выбранный день пар нет.</p>
  </section>
</template>

<style scoped>
.day-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.table-wrap {
  overflow-x: auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.schedule-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.schedule-table th,
.schedule-table td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.schedule-table th {
  background: var(--color-bg);
  font-weight: 600;
  color: var(--color-text-muted);
}

.schedule-table tbody tr:last-child td {
  border-bottom: none;
}
</style>
