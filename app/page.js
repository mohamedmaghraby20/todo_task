
import Header from "@/components/Header";
import TodoList from "../components/TodoList";
import TodoCount from "@/components/TodoCount";
import AddTodo from "@/components/AddTodo";
import { todoAPI } from "@/services/todo-api";

export const experimental_ppr = true


export default async function Home() {
  const res = await todoAPI.getAll()
  const todos = res.data 
 
  return (
      <div className="">
          <Header/>
          <TodoCount todos={todos}/>
          <AddTodo/>
          <TodoList initialTodos={todos}/>
      </div>
  );
}
