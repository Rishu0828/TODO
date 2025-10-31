import { Button } from "@/components/ui/button";
import type { Todo } from "../../types/todo";

interface TodoSummaryProps {

  todos: Todo[];
  deleteAllCompleted: () => void;
}
export const TodoSummary = ({ todos, deleteAllCompleted }: TodoSummaryProps) => {
    const completedTodos = todos.filter(todo => todo.completed);
  return (
    <div className="text-center space-y-2">
        <p className="text-sm font-medium">{completedTodos.length}/{todos.length} todos completed</p>
        {completedTodos.length > 0 && (
            <Button variant="outline" size="sm" onClick={deleteAllCompleted} className="text-red-500  border-red-500">
                Delete all completed
            </Button>
        )}
    </div>
  )
}