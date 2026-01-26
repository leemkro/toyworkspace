import db from './db'

interface Todo {
  id: number
  title: string
  completed: number
  created_at: string
}

export const getTodos = () => {
  const todos = db.prepare('SELECT * FROM todos ORDER BY created_at DESC').all() as Todo[]
  // completed를 boolean으로 변환
  return todos.map(todo => ({
    ...todo,
    completed: todo.completed === 1
  }))
}

export const addTodo = (title: string) => {
  const result = db.prepare('INSERT INTO todos (title, completed) VALUES (?, ?)').run(title, 0)
  const newTodo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid) as Todo
  
  return {
    ...newTodo,
    completed: newTodo.completed === 1
  }
}

export const updateTodo = (id: number, completed: boolean) => {
  const result = db.prepare('UPDATE todos SET completed = ? WHERE id = ?').run(completed ? 1 : 0, id)
  
  if (result.changes > 0) {
    const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id) as Todo
    return {
      ...todo,
      completed: todo.completed === 1
    }
  }
  
  return null
}

export const removeTodo = (id: number) => {
  const result = db.prepare('DELETE FROM todos WHERE id = ?').run(id)
  return result.changes > 0
}