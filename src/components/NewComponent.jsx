import { useCallback, useMemo, useRef, useState } from "react";

const NewComponent = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  const calculate = () => {
    console.log("calculating");
    return count * 2;
  };

  const result = useMemo(() => calculate(), [count]);

  console.log("Rendered");
  console.log("Function recreated");

  return (
    <div>
      <h1>Result: {result}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

      <button onClick={handleClick}>Click here</button>
    </div>
  );
};

export default NewComponent;
