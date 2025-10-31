import type { Todo } from "../../types/todo";
import TodoItem from "./todo-item"

interface TodoListProps {
  todos: Todo[];
  onCompleted: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

export const TodoList = ({ todos, onCompleted, onDelete }: TodoListProps) => {
  const todosSorted = todos.sort((a, b) => {
    if(a.completed === b.completed) {
      return b.id - a.id;
    }
    return a.completed ? 1 : -1;
  })
  return(
    <div>
        <div className="space-y-2">
        {
          todosSorted.map((todo) => (
            <TodoItem key={todo.id}
             todo={todo}
              onCompleted={onCompleted}
              onDelete={onDelete}
              />
          ))
        }
        </div>
        {todosSorted.length === 0 && (
          <p className="text-center text-gray-500">No todos yet. Add a new one!</p>
        )}
    </div>
  )
}



    
