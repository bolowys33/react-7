import { useState } from "react";
import { useCount } from "../hooks/useCount";

const Counter = () => {
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const {count, decreaseCount, increaseCount, resetCount} = useCount()

  

  return (
    <div>
      <h1>Counter App</h1>
      <p>This is a simple counter app.</p>

      {isAuthenticated ? (
        <>
          <h2>Count: {count}</h2>

          <button onClick={increaseCount}>Increment</button>
          <button onClick={decreaseCount}>Decrement</button>
          <button onClick={resetCount}>Reset</button>

          <div>
            <button onClick={() => setIsAuthenticated(false)}>Log Out</button>
          </div>
        </>
      ) : (
        <>
          <h2>Please log in to access the counter.</h2>
          <button onClick={() => setIsAuthenticated(true)}>Log In</button>
        </>
      )}
    </div>
  );
};

export default Counter;
