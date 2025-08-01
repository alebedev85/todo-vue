import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTodoStore, Filter } from '../../stores/todo'

export function useTodos() {
  const todoStore = useTodoStore()
  const { filteredTodos, filter } = storeToRefs(todoStore)

  const editingId = ref<number | null>(null)
  const editText = ref('')

  function toggle(id: number) {
    todoStore.toggleTodo(id)
  }

  function remove(id: number) {
    todoStore.removeTodo(id)
  }

  function startEdit(todoId: number, currentText: string) {
    editingId.value = todoId
    editText.value = currentText
  }

  function saveEdit(id: number) {
    if (editText.value.trim()) {
      todoStore.editTodo(id, editText.value.trim())
      editingId.value = null
      editText.value = ''
    }
  }

  function cancelEdit() {
    editingId.value = null
    editText.value = ''
  }

  function setFilter(f: Filter) {
    todoStore.setFilter(f)
  }

  return {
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
  }
}
