import React from 'react';
import Counter from './Counter';    
import Property from './Property';   
import Stateeg from './Stateeg';

function Condition() {
  let a =false;

  // if (a) {
  //   return <Counter />;
  // } else {
  //   return <Property name='Sush'age={23} gender='female' place='Kerala' />; //Using If Statements
  // }

  // return a ? <Counter/> : <Stateeg/>;//Ternary Operators

  // return <Counter/>&&<Stateeg/>;//Logical operators

  return(
    <div>
      {a ? <Counter/> : <Stateeg/>} 
    </div>
  ); //Condition Rendering with components


}

export default Condition;
