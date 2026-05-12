import React from 'react'

function Myform(props) {
  return (
    <>
   <input type="text" onChange={(e)=>props.setName(e.target.value)} />
   <p>Name state variable value is {props.title} : {props.name}</p>
    </>
  )
}

export default Myform