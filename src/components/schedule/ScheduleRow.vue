<script setup>
defineProps({
  item: { type: Object, required: true },
  highlight: { type: Boolean, default: false },
})
</script>

<template>
  <tr :class="{ 'row--highlight': highlight }">
    <td>{{ item.day }}</td>
    <td>{{ item.time }}</td>
    <td>{{ item.subject }}</td>
    <td>{{ item.room }}</td>
  </tr>
</template>

<style scoped>
.row--highlight td {
  background: rgba(79, 70, 229, 0.08);
}
</style>
