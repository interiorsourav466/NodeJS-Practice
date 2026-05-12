import axios from "axios";
import { useEffect } from "react";
import {useState } from "react"; // Added useState
import { useParams,useNavigate } from "react-router-dom";
function EditUser() {
    const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const handlesubmit = (e) => {
   e.preventDefault();
   axios
     .put("http://localhost:4500/update/" + id, { name, email, password })
     .then((result) => {
       console.log("Updated:", result.data);
       navigate("/home"); // Redirect back to home after editing
     })
     .catch((err) => console.log(err));
 };
  
  useEffect(()=>{
    axios
      .get("http://localhost:4500/edituser/" + id)
      .then((result) => {
        console.log(result.data);
        setName(result.data.name);
        setEmail(result.data.email);
        setPassword(result.data.password);
      })
      .catch((err) => console.log(err));
  },[id])
  return (
    <div>
      <h1>Edit Section </h1>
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
          Password:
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
}

export default EditUser;
