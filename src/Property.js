import React from 'react'

function Property(props) {
  console.log(props);
  return (
    <div>
      <h3>{props.name}<br/>{props.age}<br/>{props.gender}<br/>{props.place}</h3>
    </div>
  )
}

export default Property
