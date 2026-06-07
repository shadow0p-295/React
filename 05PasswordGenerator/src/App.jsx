import { useState,useCallback,useEffect,useRef } from 'react'

import './App.css'
function App() {
  const [length, setLength] = useState(0)
  const [numberallowed,setnumberallowed]=useState(false)
  const [charallowed,setcharallowed]=useState(false)
  const [password,setpassword]=useState("")        

const copypasstoclipboard=useCallback(()=>{
  passwordref.current?.select()
  passwordref.current?.setSelectionRange(0,26)
  window.navigator.clipboard.writeText(password)},[password]
)
  //useref
  const passwordref=useRef(null)

//useCallback(fn,dependencies)
  const passwordgenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberallowed){
      str=+"0123456789" 
    }
    if(charallowed){
      str+="!@~#$%^&*()_"
    }
for(let i=0;i<=length;i++){
  let char=Math.floor(Math.random()*str.length+1)
  pass+=str.charAt(char)
}
setpassword(pass)


  },[length,numberallowed,charallowed,setpassword])

  //useEffect(callback,dependencies)
useEffect(()=>{
  passwordgenerator()
},[length,numberallowed,charallowed,passwordgenerator])


  return (
    <>
      
      <div className="w-full max-w-md mx-auto shadow-md 
      rounded-lg px-4 my-8 text-orange-500 bg-gray-800" style={{background:"gray" ,color:"white",textAlign:"center"}} >Test</div>
    <div className='classname="flex shadow rounded-lg overflow-hidden mb-4"'></div>
    <input type="text" value={password} className="outline-none w-full py-1 px-10" placeholder='password' readOnly ref={passwordref}/>
    <button onClick={copypasstoclipboard}>copy</button>
    <div className="flex items-center gap-2">
     <input type="range" min="8" max="25" value={length}  onChange={(e)=>{
      setLength(e.target.value)
     }}/>
    
     <label style={{color:"white"}}>length:{length }</label></div>
     <div className="flex items-center gap-2">
 <input type="checkbox" defaultChecked={numberallowed} onChange={()=>{
  setnumberallowed((prev)=>!prev);
 }}/>
 <label style={{color:"white"}}>Numbers</label>

 <input type="checkbox" defaultChecked={charallowed} onChange={()=>{
  setcharallowed((prev)=>!prev);
 }}/>
 <label style={{color:"white"}}>SpecialCharacters</label>
 
     </div>
    </>
   
  )
}

export default App


//