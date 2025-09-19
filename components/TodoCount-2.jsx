"use client"; 
import useTodoStore from "@/store/todoStore";

function TodoCount2() {


  const { todos } = useTodoStore();

  const completedCount = todos.filter((todo) => todo.status === "completed").length;
  const totalCount = todos.length;

  return (
    <div>
      {totalCount > 0 && (
        <div className="mt-4">
          <p className="text-sm text-gray-500 mt-2">You have ve got {totalCount} tasks to do</p>
          <div className="bg-white rounded-lg shadow-sm border p-4 inline-block">
            <div className="flex items-center gap-4 text-sm">
              <div className="text-gray-600">
                Completed: <span className="font-medium text-green-600">{completedCount}</span>
              </div>
              <div className="text-gray-600">
                Remaining: <span className="font-medium text-blue-600">{totalCount - completedCount}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default TodoCount2;
