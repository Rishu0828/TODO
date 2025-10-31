import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import type { Todo } from "../../types/todo"

interface TodoItemProps {
  todo: Todo
  onCompleted: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
}

export default function TodoItem({ todo, onCompleted, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center gap-2 w-full">
      <Label
        htmlFor={`todo-${todo.id}`}
        className={`flex items-center gap-3 border rounded-md p-4 m-4 bg-white hover:bg-slate-50 grow transition-all ${
          todo.completed ? "border-gray-300 opacity-80" : "border-gray-400"
        }`}
      >
        <Checkbox
          id={`todo-${todo.id}`}
          className="border-gray-300 scale-125"
          checked={todo.completed}
          onCheckedChange={(checked) => onCompleted(todo.id, Boolean(checked))}
        />
        <span
          className={`text-base ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      </Label>

      <Button
        onClick={() => onDelete(todo.id)}
        variant="ghost"
        size="icon"
        className="hover:bg-red-50 transition-all"
        title="Delete todo"
      >
        <Trash2 size={20} className="text-red-500" />
      </Button>
    </div>
  )
}
