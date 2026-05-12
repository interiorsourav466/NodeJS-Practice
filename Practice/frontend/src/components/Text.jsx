import React, { useContext } from 'react'
import { ThemeContext, UserContext } from '../App'

const Text = () => {
  const user=useContext(UserContext)
  const{theme,setTheme}=useContext(ThemeContext);
  function toggleTheme(){
    if(theme=='light')
      setTheme('dark')
    else
      setTheme('light')
  }
  return (
    <div>
      <button onClick={toggleTheme}>
        Change Theme
      </button>
      {user.name}
    </div>
  )
}

export default Text