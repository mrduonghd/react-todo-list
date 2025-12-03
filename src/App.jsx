import React, { useEffect, useState } from "react";
import { NewTodoForm } from "./Todo/NewTodoForm";
import { TodoList } from "./Todo/TodoList";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import Hook from "./Hook/Hook";
import { MovieCard } from "./Movie/components/MovieCard";
import { Home } from "./Movie/pages/Home";
import { Favorite } from "./Movie/pages/Favorite";
import { NavBar } from "./Movie/components/NavBar";
import { MovieProvider } from "./Movie/contexts/MovieContext";
import "./css/App.css";
import { MovieDetailPage } from "./Movie/pages/MovieDetailPage";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const localValue = localStorage.getItem("TODOS");
    if (localValue == null) return [];
    return JSON.parse(localValue);
  });

  useEffect(() => {
    localStorage.setItem("TODOS", JSON.stringify(todos));
  }, [todos]);

  function addTodo(title) {
    setTodos((currentTodos) => {
      return [
        ...currentTodos,
        {
          id: crypto.randomUUID(),
          title,
          complete: false,
        },
      ];
    });
  }

  function updateTodo(id, newTitle) {
    setTodos((currentTodos) => {
      return currentTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, title: newTitle };
        }
        return todo;
      });
    });
  }

  function toggleTodo(id, completed) {
    setTodos((currentTodos) => {
      return currentTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed };
        }
        return todo;
      });
    });
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => {
      return currentTodos.filter((todo) => todo.id !== id);
    });
  }

  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route
            path="/todo"
            element={
              <>
                <NewTodoForm onSubmit={addTodo} />
                <h1 className="header">Todo List</h1>
                <TodoList
                  todos={todos}
                  toggleTodo={toggleTodo}
                  deleteTodo={deleteTodo}
                  updateTodo={updateTodo}
                />
              </>
            }
          />
          <Route
            path="/hook"
            element={
              <>
                <h1 className="header">Hook</h1>
                <Hook />
              </>
            }
          />
          <Route path="/" element={<Home />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}
