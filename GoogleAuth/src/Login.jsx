import { GoogleLogin } from '@react-oauth/google'
import React from 'react'

function Login() {
    const handlesuccess=(credential)=>{
        console.log(credential);
    }
    const handleerror=()=>{
        console.log("Login Error");
    }
  return (
    <div>
        <h1> Login section</h1>
         <GoogleLogin
        onSuccess={{handlesuccess}}
        onError={handleerror}
    />
    </div>
  )
}

export default Login