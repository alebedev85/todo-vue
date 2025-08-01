<script setup lang="ts">
import TodoInput from './components/TodoInput/TodoInput.vue'
import TodoList from './components/TodoList/TodoList.vue'
</script>

<template>
  <main>
    <h1>Vue 3 + Pinia ToDo</h1>
    <TodoInput />
    <TodoList />
  </main>
</template>

<style scoped>
main {
  max-width: 480px;
  margin: 2rem auto;
  font-family: Arial, sans-serif;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}

h1 {
  text-align: center;
  margin-bottom: 1rem;
}
</style>
