import { useEffect, useState } from "react";

const Counter2 = () => {
  const [count, setCount] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000);

      document.title = `Count: ${count}`;

      return () => clearInterval(interval);
    }
  }, [count, isAuthenticated]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCount(0);
  };

  return (
    <div>
      <h1>Counter App</h1>
      <p>This is a simple counter app.</p>

      {isAuthenticated ? (
        <>
          <h2>Count: {count}</h2>

          <div>
            <button onClick={handleLogout}>Log Out</button>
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

export default Counter2;
