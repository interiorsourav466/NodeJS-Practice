import React, { createContext, useContext, useState } from 'react';

const CountContext = createContext();

// ADD THE 'export' KEYWORD HERE
export function CountProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}

export const useCount = () => useContext(CountContext);
