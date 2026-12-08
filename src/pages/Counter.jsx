import { useState } from "react";
import { useCount } from "../hooks/useCount";
import { useLocation, useNavigate } from "react-router";

const Counter = () => {
  const { count, decreaseCount, increaseCount, resetCount } = useCount();

  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = location.state?.isAuthenticated || false;

  const [isAuthenticatedState, setIsAuthenticated] = useState(isAuthenticated);

  const handleLogOut = () => {
    setIsAuthenticated(false);
    setTimeout(() => {
      navigate("/", { state: { isAuthenticated: false } });
    }, 3000);
  };

  return (
    <div>
      <h1>Counter App</h1>
      <p>This is a simple counter app.</p>

      {isAuthenticatedState ? (
        <>
          <h2>Count: {count}</h2>

          <button onClick={increaseCount}>Increment</button>
          <button onClick={decreaseCount}>Decrement</button>
          <button onClick={resetCount}>Reset</button>

          <div>
            <button onClick={handleLogOut}>Log Out</button>
          </div>
        </>
      ) : (
        <>
          <h2>Please log in to access the counter.</h2>
          <button onClick={handleLogOut}>Log In</button>
        </>
      )}
    </div>
  );
};

export default Counter;
