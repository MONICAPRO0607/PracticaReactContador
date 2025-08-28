import { useState } from "react";
import ShowCount from "./components/ShowCount";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);

  return (
    <>
      <div className='contador'>
        <h1>Contador en React</h1>

        <ShowCount number={count} />

         <div className="buttons">
        <button onClick={decrease}>- Disminuir</button>
        <button onClick={increase}>+ Aumentar</button>
      </div>
       
      </div>
    
    </>
  )
}

export default App
