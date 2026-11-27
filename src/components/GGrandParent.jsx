import React from "react";
import GrandParent from "./GrandParent";

export const NameContext = React.createContext();

const GGrandParent = () => {
  const name = "David";


  return (
    <NameContext.Provider value={name}>
      <div>
        <h1>GGrandParent Component</h1>
        <GrandParent />
      </div>
    </NameContext.Provider>
  );
};

export default GGrandParent;
