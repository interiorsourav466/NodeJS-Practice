import React, { createContext, useState } from "react";
import Text from "./components/Text";
const UserContext = createContext();
const ThemeContext = createContext();
function App() {
  const [user, setUser] = useState({ name: "Sourav" });
  const [theme, setTheme] = useState("light");
  return (
    <div>
      <UserContext.Provider value={user}>
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <div
            id="container"
            style={{ backgroundColor: theme === "light" ? "beige" : "black" }}
          >
            <Text />
          </div>
        </ThemeContext.Provider>
      </UserContext.Provider>
    </div>
  );
}
export default App;
export { UserContext };
export{ThemeContext}
