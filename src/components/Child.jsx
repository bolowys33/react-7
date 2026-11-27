import { useContext } from "react";
import { NameContext } from "./GGrandParent";

const Child = () => {
  const name = useContext(NameContext);

  return (
    <div>
      <h1>Child Component</h1>
      <p>Name: {name}</p>
    </div>
  );
};

export default Child;
