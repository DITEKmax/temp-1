import { ref, computed, watch } from 'vue'
import { initialTasks } from '../data/tasks.js'

const STORAGE_KEY = 'student-portal-tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : [...initialTasks]
  } catch {
    return [...initialTasks]
  }
}

/**
 * Composable — общая логика заданий для нескольких компонентов.
 * Используется в App.vue (provide) и в TaskList (inject).
 */
export function useTasks() {
  const tasks = ref(loadTasks())
  let nextId =
    tasks.value.length > 0 ? Math.max(...tasks.value.map((t) => t.id)) + 1 : 1

  watch(
    tasks,
    (list) => localStorage.setItem(STORAGE_KEY, JSON.stringify(list)),
    { deep: true },
  )

  const completedCount = computed(() => tasks.value.filter((t) => t.done).length)
  const pendingCount = computed(() => tasks.value.filter((t) => !t.done).length)
  const progressPercent = computed(() =>
    tasks.value.length ? Math.round((completedCount.value / tasks.value.length) * 100) : 0,
  )

  function addTask({ title, course, deadline }) {
    tasks.value.push({
      id: nextId++,
      title: title.trim(),
      course: course.trim() || 'Без курса',
      deadline,
      done: false,
    })
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  function toggleTask(id) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  function markAllDone() {
    tasks.value.forEach((t) => {
      t.done = true
    })
  }

  function clearCompleted() {
    tasks.value = tasks.value.filter((t) => !t.done)
  }

  return {
    tasks,
    completedCount,
    pendingCount,
    progressPercent,
    addTask,
    removeTask,
    toggleTask,
    markAllDone,
    clearCompleted,
  }
}
