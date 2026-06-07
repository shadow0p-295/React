import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState()


  return (
    <div className="w-full h-screen duration-200" style={{backgroundColor:color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2" style={{backgroundColor:"black"}}>
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button onClick={() => setColor("red")} className="outline-none px-4" style={{backgroundColor:"red"}} py-1 rounded-full text-white >Red</button>
          <button onClick={() => setColor("blue")} className="outline-none px-4" style={{backgroundColor:"blue"}} py-1 rounded-full text-white >Blue</button>
          <button onClick={() => setColor("green")} className="outline-none px-4" style={{backgroundColor:"green"}} py-1 rounded-full text-white >Green</button>
          <button onClick={() => setColor("yellow")} className="outline-none px-4" style={{backgroundColor:"yellow"}} py-1 rounded-full text-white >Yellow</button>
          <button onClick={() => setColor("purple")} className="outline-none px-4" style={{backgroundColor:"purple"}} py-1 rounded-full text-white >Purple</button>
        </div>
      </div>
    </div>

  )
}

export default App
