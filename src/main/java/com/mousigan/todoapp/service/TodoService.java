package com.mousigan.todoapp.service;

import com.mousigan.todoapp.model.Todo;
import com.mousigan.todoapp.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TodoService {
    @Autowired
    private TodoRepository todoRepository;

    // Create a new todo
    public Todo createTodo(Todo todo) {
        todo.setCreatedAt(LocalDateTime.now());
        todo.setUpdatedAt(LocalDateTime.now());
        return todoRepository.save(todo);
    }

    // Get all todos
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // Get todo by id
    public Optional<Todo> getTodoById(Long id) {
        return todoRepository.findById(id);
    }

    // Update todo
    public Optional<Todo> updateTodo(Long id, Todo todoDetails) {
        Optional<Todo> todo = todoRepository.findById(id);
        if (todo.isPresent()) {
            Todo existingTodo = todo.get();
            existingTodo.setTitle(todoDetails.getTitle());
            existingTodo.setDescription(todoDetails.getDescription());
            existingTodo.setCompleted(todoDetails.getCompleted());
            existingTodo.setUpdatedAt(LocalDateTime.now());
            return Optional.of(todoRepository.save(existingTodo));
        }
        return Optional.empty();
    }

    // Delete todo
    public boolean deleteTodo(Long id) {
        if (todoRepository.existsById(id)) {
            todoRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Get active todos (not completed)
    public List<Todo> getActiveTodos() {
        return todoRepository.findByCompletedFalse();
    }

    // Get completed todos
    public List<Todo> getCompletedTodos() {
        return todoRepository.findByCompletedTrue();
    }

    // Toggle todo completion status
    public Optional<Todo> toggleTodoCompletion(Long id) {
        Optional<Todo> todo = todoRepository.findById(id);
        if (todo.isPresent()) {
            Todo existingTodo = todo.get();
            existingTodo.setCompleted(!existingTodo.getCompleted());
            existingTodo.setUpdatedAt(LocalDateTime.now());
            return Optional.of(todoRepository.save(existingTodo));
        }
        return Optional.empty();
    }
}
