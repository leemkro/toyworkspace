import { db } from './db'
import { todos } from '../database/schema'
import { eq, desc } from 'drizzle-orm'

export const getTodos = () => {
  const result = db.select().from(todos).orderBy(desc(todos.createdAt)).all()
  
  // completed를 boolean으로 변환
  return result.map(todo => ({
    ...todo,
    completed: todo.completed === 1,
    createdAt: todo.createdAt ? new Date(Number(todo.createdAt) * 1000) : null
  }))
}

export const addTodo = (title: string) => {
  const result = db.insert(todos)
    .values({ title, completed: 0 })
    .returning()
    .get()
  
  return {
    ...result,
    completed: result.completed === 1,
    createdAt: result.createdAt ? new Date(Number(result.createdAt) * 1000) : null
  }
}

export const updateTodo = (id: number, completed: boolean) => {
  const result = db.update(todos)
    .set({ completed: completed ? 1 : 0 })
    .where(eq(todos.id, id))
    .returning()
    .get()
  
  if (result) {
    return {
      ...result,
      completed: result.completed === 1,
      createdAt: result.createdAt ? new Date(Number(result.createdAt) * 1000) : null
    }
  }
  
  return null
}

export const removeTodo = (id: number) => {
  const result = db.delete(todos)
    .where(eq(todos.id, id))
    .returning()
    .get()
  
  return !!result
}