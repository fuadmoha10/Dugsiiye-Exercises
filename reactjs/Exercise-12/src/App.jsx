import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [Iscounting, setIsCounting] = useState(false);

  const decrease = () => {

    if (count === 1) {
     setIsCounting(false)
  }
    if (count > 0) {
      setCount((c) => c - 1)
        
    }
  };

  

  const increase = () => {
    setCount((c) => c + 1);
    setIsCounting(true)
  };

  return (
    <>
      <p>{count}</p>

      <button disabled={!Iscounting} onClick={decrease}>
        Decrement
      </button>

      <button onClick={increase}>
        Increment
      </button>
    </>
  );
};

export default App;