<script setup lang="ts">
import { useTodos } from '../composables/useTodos'

const {
  filteredTodos,
  filter,
  editingId,
  editText,
  toggle,
  remove,
  startEdit,
  saveEdit,
  cancelEdit,
  setFilter
} = useTodos()
</script>

<template>
  <div>
    <div class="filters">
      <button
        :class="{ active: filter === 'all' }"
        @click="setFilter('all')"
      >
        All
      </button>
      <button
        :class="{ active: filter === 'active' }"
        @click="setFilter('active')"
      >
        Active
      </button>
      <button
        :class="{ active: filter === 'completed' }"
        @click="setFilter('completed')"
      >
        Completed
      </button>
    </div>

    <ul>
      <li v-for="todo in filteredTodos" :key="todo.id" class="todo-item">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="toggle(todo.id)"
        />

        <template v-if="editingId === todo.id">
          <input
            v-model="editText"
            @keyup.enter="saveEdit(todo.id)"
            @blur="saveEdit(todo.id)"
            @keyup.esc="cancelEdit"
            autofocus
          />
        </template>
        <template v-else>
          <span
            :style="{ textDecoration: todo.completed ? 'line-through' : 'none' }"
            @dblclick="startEdit(todo.id, todo.text)"
          >
            {{ todo.text }}
          </span>
        </template>

        <button @click="remove(todo.id)" class="remove-btn">Remove</button>
      </li>
    </ul>
  </div>
</template>

<style scoped src="./TodoList.scss"></style>
