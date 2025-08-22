import React, { useState } from 'react'

function Stateeg() {
    const[username,setUsername]=useState("sushmitha")

    const[password,setPassword]=useState("")


    function changeName(){
        setUsername("Hai")
    }
    
  return (
    <div>
        <h1>My name is {username}</h1>
        {/* <h3 style={{marginLeft:'20px'}}>Signup</h3>
      <input type="text"  placeholder='Enter Username' style={{marginLeft:'20px',height:'35px',width:'250px'}} value={username}/><br/>
      <input type="password" placeholder='Enter password'  style={{marginLeft:'20px',marginTop:'10px',height:'35px',width:'250px'}} value={password}/><br/> */}
      <button className='btn btn-primary' style={{marginLeft:'65px',borderRadius:'5px',width:'150px',marginTop:'10px'}} onClick={changeName}>Click</button>
    </div>
  )
}

export default Stateeg
