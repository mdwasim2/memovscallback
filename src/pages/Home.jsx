import { useMemo, useState } from "react";
import Child from "../components/Child";

export default function Home() {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);
  console.log("Home rendered");

  const person=useMemo(()=>{
    return  {
    name: "John",
    age: 30
  }
  }, [renderCount])

  return (
    <div>
      <h1 style={{ color: "#1976d2" }}>React.memo + useMemo Example</h1>
      <Child name={person} />
      <div className="button-container">
        <button onClick={() => setCount(count + 1)} className="count-button">
          Count: {count}
        </button>
        <button onClick={() => setRenderCount(renderCount + 1)} className="count-button">
          render: {renderCount}
        </button>
     
     
      </div>
    </div>
  );
}
