import { useEffect, useState } from "react";
import type { Todo } from "../types/todo";
import { dummyData } from "../data/todos";

export const useTodos = () => {
    const [todos, setTodos] = useState(() => {
        const storedTodos: Todo[] = JSON.parse(localStorage.getItem("todos") || '[]');
        return storedTodos.length > 0 ? storedTodos : dummyData;
      });
    
      useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
      }, [todos]);
    
      function handleComplete (id: number, completed: boolean){
        setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, completed } : todo)));
      }
    
      function addTodo(text: string){
        setTodos((prevTodos) => [...prevTodos, { id: Date.now(), text, completed: false }]);
      }
    
      function handleDelete(id: number){
        console.log("delete", id);
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
      }
    
      function deleteAllCompleted(){
        setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
      }

      return { todos, handleComplete, addTodo, handleDelete, deleteAllCompleted };
}