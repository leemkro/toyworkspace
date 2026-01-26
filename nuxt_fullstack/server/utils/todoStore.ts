let todos = [
  { id: 1, title: 'Nuxt 서버 API 이해하기', completed: true },
  { id: 2, title: '풀스택 앱 만들기', completed: false },
  { id: 3, title: 'DB 연동하기', completed: false }
]
let nextId = 4

export const getTodos = () => todos
export const addTodo = (title: string) => {
  const newTodo = { id: nextId++, title, completed: false }
  todos.push(newTodo)
  return newTodo
}
export const updateTodo = (id: number, completed: boolean) => {
  const todo = todos.find(t => t.id === id)
  if (todo) {
    todo.completed = completed
    return todo
  }
  return null
}
export const removeTodo = (id: number) => {
  const index = todos.findIndex(t => t.id === id)
  if (index !== -1) {
    todos.splice(index, 1)
    return true
  }
  return false
}