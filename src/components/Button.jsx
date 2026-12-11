

const Button = ({ name, type = "button" }) => {
  return <button type={type} className="bg-blue-500 text-white py-2 px-4 rounded"> {name} </button>;
};

export default Button;
