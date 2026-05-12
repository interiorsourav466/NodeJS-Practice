import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Update() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { id } = useParams();

  const navigate = useNavigate();
  useEffect(() => {
    axios.get("http://localhost:5500/getedit/" + id).then((result) => {
      console.log(result);

      setName(result.data.name);
      setEmail(result.data.email);
      setPassword(result.data.password);
    });
  });
  const handleEdit = (e) => {
    e.preventDefault();
    axios
      .put("http://localhost:5500/update/" + id, { name, email, password })
      .then((result) => {
        console.log(result);
        alert("Data updated successfully");
        navigate("/");
      });
  };
  return (
    <div>
      <form onSubmit={handleEdit}>
        <label htmlFor="ab">
          name:
          <input required type="text" id="ab" name="name" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)}
          />
        </label>
        <p>
          Email:
          <input required type="email" name="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)}
          />
        </p>
        <p>
          Password:
          <input required type="password" name="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)}
          />
        </p>
        <input type="submit" defaultValue="Registration" />
      </form>
    </div>
  );
}

export default Update;
