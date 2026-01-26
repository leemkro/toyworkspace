import { addTodo } from '~/server/utils/todoStore'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    return addTodo(body.title)
})