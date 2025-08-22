import React, { useEffect, useState } from 'react'

function Counter() {

  const [uservalue, setValue] = useState(0)
  const [userdata, setData] = useState(0)

  function incrementOne() {
    setValue(uservalue + 1);
  }
  function decrementOne() {
    setValue(uservalue - 1);
  }


  function incrementTwo() {
    setData(userdata + 1);
  }
  function decrementTwo() {
    setData(userdata - 1);
  }


  useEffect(() => {
    console.log('loading');

    // console.log('mounting');

  }, [])
  useEffect(() => {
    console.log('updating');

    // console.log('mounting');

  }, [userdata])





  return (
    <div>
      <h1>Counter value 1 : {uservalue}</h1>
      <button className='btn btn-success' style={{ marginLeft: '65px', borderRadius: '5px', width: '80px', marginTop: '10px' }} onClick={incrementOne}>+</button>
      <button className='btn btn-danger' style={{ marginLeft: '65px', borderRadius: '5px', width: '80px', marginTop: '10px' }} onClick={decrementOne}>-</button>

      <h1>Counter value 2 : {userdata}</h1>
      <button className='btn btn-success' style={{ marginLeft: '65px', borderRadius: '5px', width: '80px', marginTop: '10px' }} onClick={incrementTwo}>+</button>
      <button className='btn btn-danger' style={{ marginLeft: '65px', borderRadius: '5px', width: '80px', marginTop: '10px' }} onClick={decrementTwo}>-</button>



    </div>
  )
}
export default Counter

