"use client";
import useTodoStore from "@/store/todoStore";

function TodoCount() {
  const { todos } = useTodoStore();
  const totalCount = todos.length;

  return <p className="text-sm text-gray-500 mt-1">You have ve got {totalCount} tasks to do</p>;
}
export default TodoCount;
