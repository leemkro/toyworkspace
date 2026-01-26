const API_BASE = 'http://localhost:8080/api'

export const useTodos = () => {
  const todos = ref<any[]>([])
  const pending = ref(false)

  const fetchTodos = async () => {
    pending.value = true
    try {
      const data = await $fetch(`${API_BASE}/todos`)
      todos.value = data as any[]
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      pending.value = false
    }
  }

  const addTodo = async (title: string) => {
    try {
      await $fetch(`${API_BASE}/todos`, {
        method: 'POST',
        body: { title }
      })
      await fetchTodos()
    } catch (error) {
      console.error('Failed to add todo:', error)
    }
  }

  const toggleTodo = async (todo: any) => {
    try {
      await $fetch(`${API_BASE}/todos/${todo.id}`, {
        method: 'PUT',
        body: { completed: !todo.completed }
      })
      await fetchTodos()
    } catch (error) {
      console.error('Failed to update todo:', error)
    }
  }

  const deleteTodo = async (id: number) => {
    try {
      await $fetch(`${API_BASE}/todos/${id}`, {
        method: 'DELETE'
      })
      await fetchTodos()
    } catch (error) {
      console.error('Failed to delete todo:', error)
    }
  }

  onMounted(() => {
    fetchTodos()
  })

  return { todos, pending, addTodo, toggleTodo, deleteTodo }
}