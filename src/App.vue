<script setup>
import { ref, provide } from 'vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppNavigation from './components/layout/AppNavigation.vue'
import AppToast from './components/ui/AppToast.vue'
import StudentProfile from './components/profile/StudentProfile.vue'
import CourseList from './components/courses/CourseList.vue'
import TaskList from './components/tasks/TaskList.vue'
import ScheduleList from './components/schedule/ScheduleList.vue'
import NoteList from './components/notes/NoteList.vue'
import { useTheme } from './composables/useTheme.js'
import { useTasks } from './composables/useTasks.js'
import { useToast } from './composables/useToast.js'

/**
 * Корневой компонент: provide раздаёт общие composables дочерним компонентам.
 * Transition — плавная смена разделов (mode="out-in").
 */
const activeTab = ref('profile')

const theme = useTheme()
const tasks = useTasks()
const { toasts, showToast, removeToast } = useToast()

provide('theme', theme)
provide('tasks', tasks)
provide('showToast', showToast)

function onChangeTab(tabId) {
  activeTab.value = tabId
}
</script>

<template>
  <div class="app">
    <AppHeader />
    <AppNavigation :active-tab="activeTab" @change-tab="onChangeTab" />

    <main class="app-main">
      <Transition name="fade" mode="out-in">
        <StudentProfile v-if="activeTab === 'profile'" key="profile" />
        <CourseList v-else-if="activeTab === 'courses'" key="courses" />
        <TaskList v-else-if="activeTab === 'tasks'" key="tasks" />
        <ScheduleList v-else-if="activeTab === 'schedule'" key="schedule" />
        <NoteList v-else-if="activeTab === 'notes'" key="notes" />
      </Transition>
    </main>

    <AppToast :toasts="toasts" @dismiss="removeToast" />
  </div>
</template>
