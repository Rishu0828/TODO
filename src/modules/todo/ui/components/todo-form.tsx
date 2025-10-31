import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react";


interface AddTodoProps {
  onAddTodo: (text: string) => void;
}

export const TodoForm = ({ onAddTodo }: AddTodoProps) => {

  const [input, setInput] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!input.trim()) return;

    onAddTodo(input);
    setInput("");

  }
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-300 flex items-center justify-center space-x-2 p-4">
  <div className="flex items-center justify-center w-1/2">
   <form onSubmit={handleSubmit} className="flex">
   <Input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Whats need to be done?"
        className="w-full border border-gray-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 "
      />
      <Button className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700" type="submit">
        Add
      </Button>
   </form>
  </div>
</div>

  )
}


