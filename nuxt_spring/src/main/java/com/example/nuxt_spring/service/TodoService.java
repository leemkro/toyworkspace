package com.example.nuxt_spring.service;

import com.example.nuxt_spring.model.Todo;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class TodoService {
    private final List<Todo> todos = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong();

    public TodoService() {
        // 초기 데이터
        todos.add(new Todo(counter.incrementAndGet(), "Nuxt 프로젝트 생성", true));
        todos.add(new Todo(counter.incrementAndGet(), "Spring Boot API 구현", false));
        todos.add(new Todo(counter.incrementAndGet(), "프론트엔드 연동", false));
    }

    public List<Todo> getAllTodos() {
        return new ArrayList<>(todos);
    }

    public Todo createTodo(String title) {
        Todo todo = new Todo(counter.incrementAndGet(), title, false);
        todos.add(todo);
        return todo;
    }

    public Todo updateTodo(Long id, boolean completed) {
        return todos.stream()
                .filter(todo -> todo.getId().equals(id))
                .findFirst()
                .map(todo -> {
                    todo.setCompleted(completed);
                    return todo;
                })
                .orElse(null);
    }

    public boolean deleteTodo(Long id) {
        return todos.removeIf(todo -> todo.getId().equals(id));
    }
}
