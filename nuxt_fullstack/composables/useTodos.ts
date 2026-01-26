export const useTodos = () => {
  const todos = ref<any[]>([])
  const pending = ref(false)

  const fetchTodos = async () => {
    pending.value = true
    const { data } = await useFetch('/api/todos')
    todos.value = data.value || []
    pending.value = false
  }

  const addTodo = async (title: string) => {
    await $fetch('/api/todos', {
      method: 'POST',
      body: { title }
    })
    await fetchTodos()
  }

  const toggleTodo = async (todo: any) => {
    await $fetch(`/api/todos/${todo.id}`, {
      method: 'PUT',
      body: { completed: !todo.completed }
    })
    await fetchTodos()
  }

  const deleteTodo = async (id: number) => {
    await $fetch(`/api/todos/${id}`, {
      method: 'DELETE'
    })
    await fetchTodos()
  }

  onMounted(() => {
    fetchTodos()
  })

  return { todos, pending, addTodo, toggleTodo, deleteTodo }
}