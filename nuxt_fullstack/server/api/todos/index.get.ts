import { getTodos } from '~/server/utils/todoStore'

export default defineEventHandler(() => {
    return getTodos()
})