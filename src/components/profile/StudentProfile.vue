<script setup>
import { ref, reactive, computed, watch, inject } from 'vue'
import BaseCard from '../ui/BaseCard.vue'
import BaseInput from '../ui/BaseInput.vue'
import BaseButton from '../ui/BaseButton.vue'
import BaseModal from '../ui/BaseModal.vue'
import { student as initialStudent } from '../../data/student.js'

/**
 * Профиль с редактированием, watch, computed и inject темы.
 */
const { isDark, toggleTheme } = inject('theme')
const showToast = inject('showToast')

const isEditing = ref(false)
const showHelpModal = ref(false)

/** reactive() — глубокая реактивность объекта формы */
const form = reactive({
  fullName: initialStudent.fullName,
  group: initialStudent.group,
  email: initialStudent.email,
  semester: initialStudent.semester,
  gpa: initialStudent.gpa,
})

const snapshot = ref(JSON.stringify(form))
const isDirty = computed(() => JSON.stringify(form) !== snapshot.value)

/** watch следит за «грязной» формой и показывает подсказку в консоли (для обучения) */
watch(isDirty, (dirty) => {
  if (dirty && isEditing.value) {
    console.log('[Vue watch] Есть несохранённые изменения в профиле')
  }
})

const mood = ref(3)
const moodLabels = ['😫', '😕', '😐', '🙂', '🤩']
const moodText = computed(() => moodLabels[mood.value - 1])

const studyStreak = ref(5)

function incrementStreak() {
  studyStreak.value++
  showToast?.(`Серия: ${studyStreak.value} дней подряд!`, 'success')
}

function startEdit() {
  isEditing.value = true
}

function saveProfile() {
  snapshot.value = JSON.stringify(form)
  isEditing.value = false
  showToast?.('Профиль сохранён', 'success')
}

function resetProfile() {
  Object.assign(form, initialStudent)
  isEditing.value = false
  showToast?.('Изменения отменены', 'info')
}
</script>

<template>
  <section>
    <h2 class="section-title">Мой профиль</h2>

    <div class="profile-toolbar">
      <BaseButton :variant="isDark ? 'primary' : 'ghost'" @click="toggleTheme">
        {{ isDark ? '☀️ Светлая тема' : '🌙 Тёмная тема' }}
      </BaseButton>
      <BaseButton variant="ghost" @click="showHelpModal = true">❓ Возможности Vue</BaseButton>
    </div>

    <BaseCard title="Личные данные">
      <p v-if="isDirty && isEditing" class="dirty-hint">● Есть несохранённые изменения</p>

      <dl v-if="!isEditing" class="profile-list">
        <div class="profile-list__row">
          <dt>ФИО</dt>
          <dd>{{ form.fullName }}</dd>
        </div>
        <div class="profile-list__row">
          <dt>Группа</dt>
          <dd>{{ form.group }}</dd>
        </div>
        <div class="profile-list__row">
          <dt>Email</dt>
          <dd>{{ form.email }}</dd>
        </div>
        <div class="profile-list__row">
          <dt>Семестр</dt>
          <dd>{{ form.semester }}</dd>
        </div>
        <div class="profile-list__row">
          <dt>Средний балл</dt>
          <dd>{{ form.gpa }}</dd>
        </div>
      </dl>

      <form v-else class="profile-form" @submit.prevent="saveProfile">
        <BaseInput v-model="form.fullName" label="ФИО" />
        <BaseInput v-model="form.group" label="Группа" />
        <BaseInput v-model="form.email" label="Email" type="email" />
        <BaseInput v-model.number="form.semester" label="Семестр" type="number" />
        <BaseInput v-model.number="form.gpa" label="Средний балл" type="number" step="0.1" />
        <div class="profile-form__actions">
          <BaseButton type="submit" variant="primary">Сохранить</BaseButton>
          <BaseButton type="button" variant="ghost" @click="resetProfile">Отмена</BaseButton>
        </div>
      </form>

      <div v-if="!isEditing" class="profile-actions">
        <BaseButton variant="primary" @click="startEdit">✏️ Редактировать</BaseButton>
      </div>
    </BaseCard>

    <BaseCard title="Настроение на учёбу" class="profile-card-spaced">
      <p class="mood-display">{{ moodText }} — уровень {{ mood }} / 5</p>
      <input v-model.number="mood" type="range" min="1" max="5" class="mood-slider" />
      <p class="input-wrap__hint">v-model на &lt;input type="range"&gt;</p>
    </BaseCard>

    <BaseCard title="Серия занятий" class="profile-card-spaced">
      <p>
        Дней подряд: <strong>{{ studyStreak }}</strong>
      </p>
      <BaseButton variant="primary" @click="incrementStreak">+1 день (@click)</BaseButton>
    </BaseCard>

    <BaseModal :open="showHelpModal" title="Что демонстрирует это приложение" @close="showHelpModal = false">
      <ul class="help-list">
        <li><code>ref</code> / <code>reactive</code> — реактивное состояние</li>
        <li><code>computed</code> — вычисляемые значения</li>
        <li><code>watch</code> — реакция на изменения</li>
        <li><code>v-model</code> — двусторонняя привязка</li>
        <li><code>v-if</code> / <code>v-show</code> — условный рендер</li>
        <li><code>v-for</code> + <code>:key</code> — списки</li>
        <li><code>Transition</code> / <code>TransitionGroup</code> — анимации</li>
        <li><code>Teleport</code> — модалки и тосты</li>
        <li><code>provide</code> / <code>inject</code> — общие данные</li>
        <li>Composables — переиспользуемая логика</li>
      </ul>
      <template #footer>
        <BaseButton variant="primary" @click="showHelpModal = false">Понятно</BaseButton>
      </template>
    </BaseModal>
  </section>
</template>

<style scoped>
.profile-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.profile-card-spaced {
  margin-top: 1rem;
}

.dirty-hint {
  color: #f59e0b;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

.profile-list {
  display: grid;
  gap: 0.75rem;
}

.profile-list__row {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 0.5rem;
}

.profile-list dt {
  color: var(--color-text-muted);
  font-weight: 500;
}

.profile-list dd {
  font-weight: 600;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.profile-form__actions,
.profile-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.mood-display {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.mood-slider {
  width: 100%;
  accent-color: var(--color-primary);
}

.help-list {
  padding-left: 1.25rem;
  display: grid;
  gap: 0.35rem;
  font-size: 0.9rem;
}

.help-list code {
  background: var(--color-bg);
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  font-size: 0.85em;
}
</style>
