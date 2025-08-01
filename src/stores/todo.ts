import { defineStore } from 'pinia'

export interface Todo {
  id: number
  text: string
  completed: boolean
}

export type Filter = 'all' | 'active' | 'completed'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [] as Todo[],
    nextId: 1,
    filter: 'all' as Filter
  }),
  getters: {
    filteredTodos: (state) => {
      switch(state.filter) {
        case 'active':
          return state.todos.filter(t => !t.completed)
        case 'completed':
          return state.todos.filter(t => t.completed)
        default:
          return state.todos
      }
    }
  },
  actions: {
    addTodo(text: string) {
      this.todos.push({
        id: this.nextId++,
        text,
        completed: false
      })
    },
    toggleTodo(id: number) {
      const todo = this.todos.find(t => t.id === id)
      if (todo) todo.completed = !todo.completed
    },
    removeTodo(id: number) {
      this.todos = this.todos.filter(t => t.id !== id)
    },
    setFilter(filter: Filter) {
      this.filter = filter
    },
    editTodo(id: number, newText: string) {
      const todo = this.todos.find(t => t.id === id)
      if (todo) todo.text = newText
    }
  }
})
