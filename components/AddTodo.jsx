"use client";

import useTodoStore from "@/store/todoStore";
import { Plus } from "lucide-react";
import SpinnerTiny from "./SpinnerTiny";

let todoInitializer = {
  title: "",
  description: "",
  status: "not started",
};

function AddTodo() {
  const { addTodo, loading } = useTodoStore();

  const handleSubmit = async (e) => {
    const title = e.target.title.value;
    e.preventDefault();
    if (!title.trim()) return;
    await addTodo({ ...todoInitializer, title: title });
    e.target.reset();
    e.target.title.focus();
  };

  return (
    <form onSubmit={(e) => handleSubmit(e)} className="todo-item flex-row py-4 px-6 my-3">
      <button type="submit" disabled={loading} className="border-2 border-todo-border rounded-md cursor-pointer hover:border-slate-500">
        <Plus className="stroke-todo-border hover:stroke-slate-500" size={18} />
      </button>
      {loading ? (
        <SpinnerTiny />
      ) : (
        <input
          type="text"
          name="title"
          placeholder="add a new todo"
          className="text-sm focus:outline-none caret-todo-border text-primary-text flex-1"
          autoFocus
        />
      )}
    </form>
  );
}
export default AddTodo;
