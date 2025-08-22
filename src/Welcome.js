import React, { useEffect, useState } from 'react'

function Welcome() {
    const [count, setCount] = useState(0); 

   useEffect(() => {
    console.log("mounting");
  }, []);

  return (
    
         <div>
        <p>You clicked {count} times</p>
    <button className='btn btn-success' style={{marginLeft:'65px',borderRadius:'5px',width:'100px',marginTop:'10px'}} onClick={Welcome}>Click me</button>

    </div>
    
  )
  
}

export default Welcome;

