import styled from "styled-components";

const StyledButton = styled.button`
  background-color: ${({$primary}) => $primary ? "#4caf50" : "#f0f0f0"};
  color: ${({$primary}) => $primary ? "#fff" : "#333"};
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
`;

const DesignedButton = styled(StyledButton)`
  background-color: ${({$primary}) => $primary ? "#4caf50" : "#f0f0f0"};
  color: ${({$primary}) => $primary ? "#fff" : "#333"};
  `

const Button2 = ({ name, $primary }) => {
  return <StyledButton $primary={$primary}>{name}</StyledButton>;
};

export default Button2;
