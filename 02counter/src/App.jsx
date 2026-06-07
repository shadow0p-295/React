import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  //let counter=15
  let [counter,setCounter]=useState(2)  //[value,function to update value]
  const addValue =()=>{
    if(counter>=20){alert("haha")}
    else{
    counter++;
    setCounter(counter) } // function definition of updation of value 
    }

  const removeValue=()=>{
    if(counter<=0){
      alert("Counter vallue cannot be negative")
    }
    else{
      counter--;
      setCounter(counter)
    }
  }
  

  return (
    <>
   <h1>Chai or React</h1>
   <h2>COunter Value:{counter}</h2>
    <button onClick={addValue}>Add value</button>
    <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
