import { updateTodo } from '~/server/utils/todoStore'

export default defineEventHandler(async (event) => {
    const id = parseInt(event.context.params!.id)
    const body = await readBody(event)
    return updateTodo(id, body.completed)
})