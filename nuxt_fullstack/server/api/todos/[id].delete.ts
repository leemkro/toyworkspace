import { removeTodo } from '~/server/utils/todoStore'

export default defineEventHandler((event) => {
    const id = parseInt(event.context.params!.id)
    return { success: removeTodo(id) }
})