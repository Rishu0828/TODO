import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const HeroHome = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-100 to-blue-300 text-center">
      <h1 className="text-5xl font-extrabold text-blue-800 mb-4">
        Welcome to <span className="text-blue-600">TODO</span>
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        The best place to add your tasks and get them done!
      </p>
      <p className="text-xl font-semibold text-gray-800 italic">
        “Small daily improvements lead to stunning results. Start your task — now!”
      </p>

      <Button onClick={() => navigate('/todo')} className="bg-blue-600 text-white hover:bg-blue-700 m-4">Get Started</Button>
    </div>
  );
};
