import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
function Myform() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [myApiData, setMyApiData] = useState([]);

  const sendForm = (e) => {
    e.preventDefault(); 
    axios
      .post("http://localhost:5500/senddata", { name, email, password })
      .then((res) => {
        console.log(res.data);
        window.location.reload();
      })
      .catch((err) => console.log(err));
  };
  async function ShowAllData() {
    const mydata = await axios.get("http://localhost:5500/getuser");
    console.log(mydata.data);
    setMyApiData(mydata.data);
  }
  useEffect(() => {
    ShowAllData();
  }, []);

  const handleClick = (id) => {
    console.log(id);
    axios.delete("http://localhost:5500/deleteuser/" + id).then((res) => {
      window.location.reload();
    });
  };

  return (
    <div>
      <form onSubmit={sendForm}>
        <label htmlFor="ab">
          name:
          <input
            required
            type="text"
            id="ab"
            name="name"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <p>
          Email:
          <input
            required
            type="email"
            name="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </p>
        <p>
          Password:
          <input
            required
            type="password"
            name="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </p>
        <input type="submit" defaultValue="Registration" />
      </form>
      <table border={1}>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Password</th>
          <th>Action</th>
        </tr>
        {myApiData.map((items) => {
          return (
            <tr>
              <td>{items.name}</td>
              <td>{items.email}</td>
              <td>{items.password}</td>
              <td>
                <button>
                  <NavLink to={`update/${items._id}`}>Edit</NavLink>
                </button>
                <button
                  onClick={() => {
                    handleClick(items._id);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
}

export default Myform;
