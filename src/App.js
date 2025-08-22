import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Content from './Components/Content';
import Stateeg from './Stateeg';
import Counter from './Counter';
import Props from './Property';
import Condition from './Condition';
import Welcome from './Welcome';
import Conditionrendering from './Conditionrendering';
import {BrowserRouter,Routes,Route} from "react-router-dom"

function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/condition' element={<><Navbar/><Content/></>}>

        </Route>

        <Route></Route>
      </Routes>
      </BrowserRouter>
     


      {/* <Navbar/>
      <Content/> */}
     {/* <Stateeg/> */}
      {/* <Counter/> */}
      
     {/* <Props name="Sushmitha" age={23} gender="Female" place="Kerala"/> */}
     {/* <Condition/> */}
     {/* <Welcome/> */}
     {/* <Conditionrendering/> */}
    </div> 
  );
}

export default App;
