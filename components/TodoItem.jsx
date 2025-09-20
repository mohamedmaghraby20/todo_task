"use client";

/**
 * TODOS
 * -Check if the user changed the todo or not before sending update request (done)
 * -Make sure to send the update after a certain time automatically in case if user forgets to click outside the input (blur event)
 *  (debounce) with onChange event (done)
 * -Handle description field (icon to to show/hide description with at least 1 line height) (done)
 * -toggle todo completed (done)
 * -Create a status toggle component
 * -Responsive design (done)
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
    } else {
      seToggleCompleted(true);
      await toggleTodoStatus(todo.id, "done");
    }
  };

 return (
  <div className="p-4 bg-[#F5F7F9] rounded-lg flex flex-col gap-2 w-full">

    {/* Top row */}
    <div className="flex items-start gap-2 w-full">

      <div className="flex gap-2 items-start sm:items-center flex-1 min-w-0">
        {/* Completed Toggle */}
        <button
          onClick={handleToggleCompleted}
          className={`mt-0.5 w-5 h-5 rounded-sm flex items-center justify-center flex-shrink-0 ${
            toggleCompleted ? "bg-blue-500" : "bg-white border-2 border-slate-400"
          }`}
          disabled={loading}
        >
          <Check className="stroke-white" size={12} />
        </button>

        {/* Title + Status stacked */}
        <div className="flex flex-col sm:flex-row sm:items-center w-full min-w-0 mt-[2px]">
          <input
            defaultValue={todo.title}
            disabled={loading || toggleCompleted}
            onChange={(e) => debouncedTodoUpdate("title", e.target.value)}
            className={`bg-transparent focus:outline-none text-sm w-full sm:flex-1 ${
              toggleCompleted ? "line-through text-gray-400" : "text-slate-800"
            }`}
          />
          <span className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-0 sm:ml-2 flex-shrink-0">{todo.status}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 items-start flex-shrink-0">
        <button onClick={handleDescription} disabled={loading} title="Show/Hide Description">
          {!expandDescription ? (
            <CircleChevronRight className="w-5 h-5 stroke-blue-400 fill-white hover:stroke-blue-500" />
          ) : (
            <CircleChevronDown className="w-5 h-5 stroke-white fill-blue-400" />
          )}
        </button>
        <button onClick={handleDelete} disabled={loading} title="Delete Task">
          <Trash2 className="w-5 h-5 stroke-red-400 hover:stroke-red-500" />
        </button>
      </div>

    </div>

    {/* Description */}
    {expandDescription && (
      <textarea
        placeholder="Add a description..."
        autoFocus
        defaultValue={todo.description}
        disabled={loading || toggleCompleted}
        onChange={(e) => debouncedTodoUpdate("description", e.target.value)}
        className="w-full rounded-md resize-none px-6 text-xs text-[#4A5B75] focus:outline-none mt-1"
      />
    )}
  </div>
);
};

export default TodoItem;
