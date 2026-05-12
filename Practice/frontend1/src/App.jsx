import { useState,useEffect } from "react";
import axios from "axios";

function App(){

  const [users,setUsers] = useState([]);

  const [formData,setFormData] = useState({
    first_name:"",
    last_name:"",
    email:"",
    gender:"",
    jobTitle:"",
    password:""
  });


  // fetch users
  const fetchUsers = async()=>{

    const res = await axios.get(
      "http://localhost:8000/api/user"
    );

    setUsers(res.data);

  }


  useEffect(()=>{
    fetchUsers();
  },[]);



  // input handle
  const handleChange = (e)=>{

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });

  }



  // create user
  const handleSubmit = async(e)=>{

    e.preventDefault();

    await axios.post(
      "http://localhost:8000/api/auth/signup",
      formData
    );

    fetchUsers();

  }



  // delete user
  const deleteUser = async(id)=>{

    await axios.delete(
      `http://localhost:8000/api/user/${id}`
    );

    fetchUsers();

  }



  return(

    <div>

      <h1>User App</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="first_name"
          placeholder="First Name"
          onChange={handleChange}
        />

        <input
          type="text"
          name="last_name"
          placeholder="Last Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          onChange={handleChange}
        />

        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button type="submit">
          Create User
        </button>

      </form>



      {/* USER LIST */}
      {
        users.map((user)=>(
          <div key={user._id}>

            <h3>{user.first_name}</h3>

            <p>{user.email}</p>

            <button
              onClick={()=>deleteUser(user._id)}
            >
              Delete
            </button>

          </div>
        ))
      }

    </div>

  )

}

export default App;