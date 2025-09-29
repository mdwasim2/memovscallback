import { useState, useMemo } from "react";

function bigLoop(num) {
  console.log("Running big loop calculation...");
  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i % num;
  }
  return total;
}

export default function App() {
  const [count, setCount] = useState(1);
  const [text, setText] = useState("");

  const calculation = useMemo(() => bigLoop(count), [count]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-gray-900">
          useMemo Demo
        </h1>

        <div className="mb-6">
          <label
            htmlFor="numberInput"
            className="block text-gray-700 font-semibold mb-2"
          >
            Enter a number:
          </label>
          <input
            id="numberInput"
            type="number"
            min="1"
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 1)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Type a number"
          />
        </div>

        <p className="mb-8 text-lg text-gray-800">
          <strong>Calculation result:</strong>{" "}
          <span className="font-mono">{calculation}</span>
        </p>

        <div>
          <label
            htmlFor="textInput"
            className="block text-gray-700 font-semibold mb-2"
          >
            Type something (won't recalc):
          </label>
          <input
            id="textInput"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Try typing here"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
