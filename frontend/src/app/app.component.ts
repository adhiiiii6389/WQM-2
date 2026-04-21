import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Todo } from './todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  todos: Todo[] = [];
  newTitle = '';

  constructor(private readonly todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe((data) => {
      this.todos = data;
    });
  }

  addTodo(): void {
    const title = this.newTitle.trim();
    if (!title) {
      return;
    }

    this.todoService.addTodo(title).subscribe((createdTodo) => {
      this.todos = [...this.todos, createdTodo];
      this.newTitle = '';
    });
  }

  toggleTodo(todo: Todo): void {
    const updated: Todo = { ...todo, completed: !todo.completed };
    this.todoService.updateTodo(updated).subscribe((savedTodo) => {
      this.todos = this.todos.map((item) => (item.id === savedTodo.id ? savedTodo : item));
    });
  }

  removeTodo(todo: Todo): void {
    if (!todo.id) {
      return;
    }

    this.todoService.deleteTodo(todo.id).subscribe(() => {
      this.todos = this.todos.filter((item) => item.id !== todo.id);
    });
  }
}
