"use client";

/**
 * TODOS
 * -Check if the user changed the todo or not before sending update request (done)
 * -Make sure to send the update after a certain time automatically in case if user forgets to click outside the input (blur event)
 *  (debounce) with onChange event (done)
 * -Handle description field (icon to to show/hide description with at least 1 line height) (done)
 * -toggle todo completed (done)
 * -Create a status toggle component
 */

import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";

import useTodoStore from "@/store/todoStore";
import { Check, CircleChevronDown, CircleChevronRight, Trash2 } from "lucide-react";
import { useState } from "react";

const TodoItem = ({ todo }) => {
  const { updateTodo, deleteTodo, loading, toggleTodoStatus } = useTodoStore();
  const [expandDescription, setExpandDescription] = useState(false);
  const [toggleCompleted, seToggleCompleted] = useState(todo.status === "done");

  const debouncedTodoUpdate = useDebouncedCallback((field, value) => {
    if (!value.trim() || value === todo[field]) return;
    updateTodo({ ...todo, [field]: value });
  }, 3000);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTodo(todo.id);
    }
  };

  const handleDescription = () => {
    setExpandDescription(!expandDescription);
  };

  const handleToggleCompleted = async () => {
    if (todo.status === "done") {
      seToggleCompleted(false);
      await toggleTodoStatus(todo.id, "not started");
    }
    else {
      seToggleCompleted(true);
      await toggleTodoStatus(todo.id, "done");
    }
  };

  return (
    <div className="py-4 px-6 bg-[#F5F7F9] rounded-lg flex items-start gap-3">
      {/* Mark Completed */}

      {/* 1 */}
      <button
        onClick={handleToggleCompleted}
        className={`rounded-sm ${toggleCompleted ? "bg-blue-500" : "bg-white border-2 border-slate-400"} p-[2px] flex items-center justify-center`}
        title="Mark as Completed/Not Completed"
        disabled={loading}
      >
        <Check className="stroke-white cursor-pointer" size={15} />
      </button>

      {/* 2 */}
      <div className="flex-1">
        <div className="flex items-center gap-10">
          {/* Editable Field */}
          <input
            defaultValue={todo.title}
            disabled={loading}
            onChange={(e) => debouncedTodoUpdate("title", e.target.value)}
            className={`bg-transparent focus:outline-none basis-[70%] ${toggleCompleted? "line-through text-gray-400": "text-slate-800"}`}
          />

          {/* Item Status */}
          <span className="text-sm text-gray-600">{todo.status}</span>
        </div>

        {expandDescription && (
          <textarea
            placeholder="Add a description..."
            autoFocus
            defaultValue={todo.description}
            disabled={loading}
            onChange={(e) => debouncedTodoUpdate("description", e.target.value)}
            className="bg-transparent focus:outline-none mt-3 text-xs text-[#8D9CB8] w-[90%] rounded resize-none"
            // rows={1}
          />
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button onClick={handleDescription} disabled={loading} title="Show/Hide Description">
          {!expandDescription ? (
            <CircleChevronRight size={18} className="stroke-blue-400 fill-white cursor-pointer hover:stroke-blue-500" />
          ) : (
            <CircleChevronDown size={18} className="stroke-white fill-blue-400 cursor-pointer" />
          )}
        </button>
        <button onClick={handleDelete} disabled={loading} title="Delete Task">
          <Trash2 size={18} className="stroke-red-400 cursor-pointer hover:stroke-red-500" />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
