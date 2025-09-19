
import TodoList from "../components/TodoList";
import AddTodo from "@/components/AddTodo";
import { todoAPI } from "@/services/todo-api";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";

export const experimental_ppr = true


export default async function Home() {
  const res = await todoAPI.getAll()
  const todos = res.data 
 
  return (
      <div className="container">
          <Navbar/>
          <Header/>
          <AddTodo/>
          <TodoList initialTodos={todos}/>
      </div>
  );
}
