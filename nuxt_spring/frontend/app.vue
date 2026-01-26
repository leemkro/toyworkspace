<template>
  <div class="container">
    <h1>📝 Todo App (Nuxt + Spring Boot)</h1>
    <p class="subtitle">Nuxt 프론트엔드 + Spring Boot REST API</p>

    <div class="add-todo">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        placeholder="새로운 할 일을 입력하세요"
      />
      <button @click="addTodo">추가</button>
    </div>

    <div v-if="pending" class="loading">로딩 중...</div>

    <ul class="todo-list">
      <li v-for="todo in todos" :key="todo.id" class="todo-item">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="toggleTodo(todo)"
        />
        <span :class="{ completed: todo.completed }">{{ todo.title }}</span>
        <button @click="deleteTodo(todo.id)" class="delete-btn">삭제</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { todos, pending, addTodo: add, toggleTodo, deleteTodo } = useTodos()
const newTodo = ref('')

const addTodo = async () => {
  if (newTodo.value.trim()) {
    await add(newTodo.value)
    newTodo.value = ''
  }
}
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #6366f1;
  text-align: center;
}

.subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 30px;
}

.add-todo {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.add-todo input {
  flex: 1;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}

.add-todo button {
  padding: 10px 20px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}

.add-todo button:hover {
  background: #4f46e5;
}

.loading {
  text-align: center;
  color: #666;
  padding: 20px;
}

.todo-list {
  list-style: none;
  padding: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 5px;
  margin-bottom: 10px;
}

.todo-item input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.todo-item span {
  flex: 1;
  font-size: 16px;
}

.todo-item span.completed {
  text-decoration: line-through;
  color: #999;
}

.delete-btn {
  padding: 5px 15px;
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
}

.delete-btn:hover {
  background: #cc0000;
}
</style>