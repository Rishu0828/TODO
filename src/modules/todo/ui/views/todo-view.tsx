import { TodoForm } from "../components/todo-form";
import { TodoList } from "../components/todo-list";
import { TodoSummary } from "../components/todo-summary";
import { useTodos } from "../../hooks/use-todos";
export function TodoView() {
  const { todos, handleComplete, addTodo, handleDelete, deleteAllCompleted } = useTodos();


  return (
    <div className="py-10 h-screen space-y-5 overflow-y-auto">


      <h1 className="text-2xl font-bold text-center mb-4">YOUR TODOS</h1>
      <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5 space-y-6">
        <TodoList
          todos={todos}
          onCompleted={handleComplete}
          onDelete={handleDelete}
        />
        <TodoForm
          onAddTodo={addTodo}
        />
      </div>
      <TodoSummary todos={todos} deleteAllCompleted={deleteAllCompleted} />
    </div>)
}

