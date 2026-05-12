"use client"
import React, { useState } from 'react'
import api from '../api'

function User() {
const [user,setUser]=useState([])
    api.get("/posts").then((res)=>{
        console.log(res.data);
        setUser(res.data)
    },[])
  return (
    <div>
        <h1>User Data</h1>
        {user.map((user)=>{
            return(
                <div key={user.id}>
                    <p>{user.title}</p>
                </div>
            )
        })
        }
    </div>
  )
}

export default User