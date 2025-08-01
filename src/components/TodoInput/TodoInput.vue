<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../../stores/todo'

const todoText = ref('')
const todoStore = useTodoStore()

function add() {
  if (todoText.value.trim()) {
    todoStore.addTodo(todoText.value.trim())
    todoText.value = ''
  }
}
</script>

<template>
  <div class="todoInput">
    <input
      v-model="todoText"
      @keyup.enter="add"
      placeholder="Add new task"
      autofocus
    />
    <button @click="add">Add</button>
  </div>
</template>

<style scoped src="./TodoInput.scss"></style>
