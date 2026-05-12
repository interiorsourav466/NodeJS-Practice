import React from "react";
import axios from "axios"
import { useState } from "react";
import {useNavigate} from 'react-router-dom'

const Myform = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate=useNavigate()
  const handlesubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:4500/formsend", { name, email, password })
      .then((response) => console.log(response));
      navigate("/home")
  };
  return (
    <div>
      <h1>Fill up this form first</h1>
      <form onSubmit={handlesubmit}>
        <p>
          Name:
          <input
            type="text"
            name="name"
            onChange={(e) => setName(e.target.value)}
          />
        </p>
        <p>
          Email:
          <input
            type="email"
            name="email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </p>
        <p>
          password:
          <input
            type="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </p>
        <input type="submit" defaultValue="submit" />
      </form>
    </div>
  );
};

export default Myform;
