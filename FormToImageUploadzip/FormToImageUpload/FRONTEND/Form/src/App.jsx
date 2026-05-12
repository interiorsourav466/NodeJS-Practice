import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Myform from './components/Myform';
import Home from './components/Home';
import EditUser from './components/EditUSer';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Myform/>} ></Route>
        <Route path='/home' element={<Home/>} ></Route>
        <Route path='/edit/:id' element={<EditUser/>} ></Route>
        
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
