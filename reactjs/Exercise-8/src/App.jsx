
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(30);
  const [count, setCount] = useState(30);
  const [isRuning, setIsRuning] = useState(false);

  useEffect(() => {
    if (!isRuning || count <= 0) return;

    const timerId = setInterval(() => {
      setCount((s) => s - 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [isRuning, count]);

  const handleInput = (e) => {
    const values = Number(e.target.value);
    
    setData(values);
    setCount(values);
    setIsRuning(false);
  };

  function handleStart() {
    if (count > 0) {
      setIsRuning(true);
    }
  }

  function handleStop() {
    setIsRuning(false);
  }

  function handleReset() {
    setIsRuning(false);
    setCount(data);
  }

  return (
    <>
      <h1>Countdown Timer</h1>
      <span>Set Time (seconds):</span>

      <input
        type="number"
        value={data}
        onChange={handleInput}
      />

      <h2>Countdown {count} seconds</h2>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </>
  );
}

export default App;
