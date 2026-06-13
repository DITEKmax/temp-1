<script setup>
import { ref, computed, inject } from 'vue'
import BaseCard from '../ui/BaseCard.vue'
import BaseInput from '../ui/BaseInput.vue'
import BaseButton from '../ui/BaseButton.vue'

/**
 * Раздел «Заметки» — динамический список (push/splice).
 * inject('showToast') — вызов функции из корневого App.vue (provide/inject).
 */

const showToast = inject('showToast')

const newNoteText = ref('')
const notes = ref([
  { id: 1, text: 'Повторить директивы v-if и v-for' },
  { id: 2, text: 'Разобрать Composition API' },
])
let noteId = 3

const notesCount = computed(() => notes.value.length)

function addNote() {
  const text = newNoteText.value.trim()
  if (!text) return
  notes.value.unshift({ id: noteId++, text })
  newNoteText.value = ''
  showToast?.('Заметка добавлена', 'success')
}

function removeNote(id) {
  notes.value = notes.value.filter((n) => n.id !== id)
  showToast?.('Заметка удалена', 'info')
}

/** @keyup.enter на поле ввода — добавление без клика по кнопке */
function onEnter() {
  addNote()
}
</script>

<template>
  <section>
    <h2 class="section-title">Заметки ({{ notesCount }})</h2>

    <BaseCard title="Новая заметка">
      <form class="note-form" @submit.prevent="addNote">
        <BaseInput
          v-model="newNoteText"
          label="Текст"
          placeholder="Введите заметку и нажмите Enter..."
          hint="Демонстрация @submit.prevent и @keyup.enter"
          @keyup.enter="onEnter"
        />
        <BaseButton type="submit" variant="primary">Добавить</BaseButton>
      </form>
    </BaseCard>

    <TransitionGroup name="list" tag="ul" class="note-list">
      <li v-for="note in notes" :key="note.id" class="note-item">
        <span>{{ note.text }}</span>
        <button type="button" class="note-item__delete" title="Удалить" @click="removeNote(note.id)">
          🗑
        </button>
      </li>
    </TransitionGroup>

    <p v-if="!notes.length" class="empty-hint">Заметок пока нет — добавьте первую.</p>
  </section>
</template>

<style scoped>
.note-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.note-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.note-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.note-item__delete {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.1rem;
  opacity: 0.6;
}

.note-item__delete:hover {
  opacity: 1;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}

.list-move {
  transition: transform 0.3s ease;
}
</style>
