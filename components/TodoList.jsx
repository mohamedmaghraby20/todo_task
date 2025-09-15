"use client";

import useTodoStore from "@/store/todoStore";
import TodoItem from "./TodoItem";
import { useEffect } from "react";

const TodoList = ({ initialTodos }) => {
  const { todos, loading, error, setTodos, isHydrated } = useTodoStore();

  useEffect(() => {
    if (!isHydrated) {
      setTodos(initialTodos);
    }
  }, [initialTodos, setTodos]);

  if (!isHydrated) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading tasks...</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No tasks yet. Create your first task above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
