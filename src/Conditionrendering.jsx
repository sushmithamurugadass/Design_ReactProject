import React, { useState } from 'react'

function Conditionrendering() {
  const[state,setState]=useState(true)

  function toggle(){
  setState(!state)
  }

  if (state) {
    return login() ;
  } else {
    return register() ;
  }
 
function login(){
  return(
    <>
    <h1>Login</h1>
    <input type="text" placeholder="username"/><br/>
    <input type="password" placeholder="password"/><br/>
      <button className='btn btn-success' onClick={toggle}>Switch</button>

    </>
  )
}



function register(){
  return(
    <>
 <h1>Register</h1>
    <input type="text" placeholder="username"/><br/>
    <input type="password" placeholder="password"/><br/>
          <button className='btn btn-success' onClick={toggle}>Switch</button>

    </>
  )
}


  return (
    <div>
      {state ? login() : register()}
       
      <button className='btn btn-success' onClick={toggle}>Switch</button>
    </div>
  )
}

export default Conditionrendering
