import React from 'react'
import { GoogleOAuthProvider } from '@react-oauth/google';
import Login from './Login';
const App = () => {
  return (
    <div>
      <GoogleOAuthProvider clientId='486204987378-phf6jq232uk0f3l614tqk4akm963269p.apps.googleusercontent.com'>
        <Login/>
      </GoogleOAuthProvider>
    </div>
  )
}

export default App