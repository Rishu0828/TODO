import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import { HomeView } from '@/modules/home/ui/views/home-view'
import { TodoView } from '@/modules/todo/ui/views/todo-view'
function App() {
  
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
          <Route path="/todo" element={<TodoView />} />
        
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
