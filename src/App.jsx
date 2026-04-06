import { useState } from "react";

function App() {
  const [color, setColor] = useState("bg-white");

  return (
    <div className={`w-full h-screen flex flex-col justify-between p-4 transition-all duration-300 ${color}`}>
      
  
      <h1 className="text-2xl font-bold text-center">
        Color Changer 🎨
      </h1>

      <div className="flex w-full">
        
        <button
          onClick={() => setColor("bg-red-500")}
          className="flex-1 mx-2 py-2 bg-red-500 text-white rounded border-2 
                     hover:bg-red-700 hover:scale-105 transition-all duration-200"
        >
          Red
        </button>

        <button
          onClick={() => setColor("bg-blue-500")}
          className="flex-1 mx-2 py-2 bg-blue-500 text-white rounded border-2  
                     hover:bg-blue-700 hover:scale-105 transition-all duration-200"
        >
          Blue
        </button>

        <button
          onClick={() => setColor("bg-green-500")}
          className="flex-1 mx-2 py-2 bg-green-500 text-white rounded border-2 
                     hover:bg-green-700 hover:scale-105 transition-all duration-200"
        >
          Green
        </button>

        <button
          onClick={() => setColor("bg-purple-500")}
          className="flex-1 mx-2 py-2 bg-purple-500 text-white rounded border-2 
                     hover:bg-purple-700 hover:scale-105 transition-all duration-200"
        >
          Purple
        </button>

        <button
          onClick={() => setColor("bg-orange-500")}
          className="flex-1 mx-2 py-2 bg-orange-500 text-white rounded border-2 
                     hover:bg-orange-700 hover:scale-105 transition-all duration-200"
        >
          Orange
        </button>

      </div>

    </div>
  );
}

export default App;