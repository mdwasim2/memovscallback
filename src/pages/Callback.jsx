import { useCallback, useState } from "react";
import DisplayName from "../components/DisplayName";


export default function Callback() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);


  const handleShowName = useCallback( ()=>{
    alert(`Your name is ${name}`)
  }, [name]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8">useCallback Example</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mb-6 px-4 py-2 border border-gray-300 rounded-md w-72 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      <button
        onClick={() => setCount((c) => c + 1)}
        className="mb-8 px-6 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
      >
        Increment Counter ({count})
      </button>

      <DisplayName onShowName={handleShowName} />
    </div>
  );
}
