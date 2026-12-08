import { useState } from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuthenticated(true);
    setTimeout(() => {
      navigate("/counter", { state: { isAuthenticated: true } });
    }, 5000);
  };

  return (
    <div>
      <div>
        <h1>Counter App</h1>
        <p>This is a simple counter app.</p>

        <h2>Please log in to access the counter.</h2>
        <button onClick={handleLogin}>Log In</button>
      </div>
    </div>
  );
};

export default Home;
