import { useParams } from "react-router";

const Id = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Item ID: {id}</h1>
    </div>
  );
};

export default Id;
