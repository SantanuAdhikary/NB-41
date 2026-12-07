import { useEffect, useState } from "react"

const App = () => {

  let [count,setCount] = useState(0)
  let [isDark , setIsDark] = useState(false)

   useEffect(()=>{

      console.log("useEffect 1")
    })
    
    useEffect(()=>{
     console.log("useEffect 2") 
    },[])
    
    useEffect(()=>{
      
      console.log("useEffect 3") 
   },[count])

  return (
    <main className={isDark ? "dark" : "light"}>
      <h1>useEffect Example</h1>

      <h1>{count}</h1>
      <button onClick={()=>setCount((pre)=>pre+1)}>increase</button>

      <button onClick={()=> setIsDark(!isDark)}>
         {isDark ? "light" : "dark"} 
      </button>
    </main>
  )
}

export default App