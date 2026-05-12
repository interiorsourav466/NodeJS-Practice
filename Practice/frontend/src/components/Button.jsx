import React from "react";
import Text from "./Text";
import { useCount } from "./CountContext";

const Button = () => {
  // Change [] to {} here
  const { count, setCount } = useCount(); 
  
  const onButtonClick = () => {
    setCount(count + 1);
  };

  return (
    <>
      <button onClick={onButtonClick}>Click to Increment</button>
      <Text />
    </>
  );
};

export default Button;
