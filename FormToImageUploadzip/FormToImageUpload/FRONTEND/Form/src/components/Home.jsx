import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios"
import { NavLink } from "react-router-dom";

function Home() {
  const [mydata, setMydata] = useState([]);

  async function getdata(){
    const apidata=await axios.get("http://localhost:4500/alluser")
    setMydata(apidata.data)
  }
 const handleDelete = (id) => {
   axios
     .delete("http://localhost:4500/deleteuser/" + id)
     .then((res) => {
       console.log(res);
       // Reload the page or filter the state to remove the user from the list
       window.location.reload();
     })
     .catch((err) => console.log(err));
 };

  useEffect(()=>{
    getdata()
  },[])
  return (
    <div>
      <h1>done</h1>
      <table border={1}>
        <tr>
          <th>sl no.</th>
          <th>name</th>
          <th>email</th>
          <th>password</th>
          <th>action</th>
        </tr>

        {mydata.map((items, i) => {
          return (
            <tr key={i}>
              <td>{i}</td>
              <td>{items.name}</td>
              <td>{items.email}</td>
              <td>{items.password}</td>
              <td>
                <NavLink to={`/edit/${items._id}`}>Edit</NavLink>
                <button onClick={() => handleDelete(items._id)}>Delete</button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
}

export default Home;
