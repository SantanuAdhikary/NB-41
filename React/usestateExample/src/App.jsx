
import React, { useState } from 'react'
import Hello from './Components/Hello';
import Hi from './Components/Hi';

const App = () => {

       let [count , setCount]   =  useState(100)

       let [isHello , setIsHello] = useState(true)

       let increase =()=>{
          
          setCount(count +1)
       }

       let decrease =()=>{

            setCount((pre)=> pre -1)
       }


  return (
    <>

     <div className="up"></div>
     <div className="center">

     </div>
     <div className="lower"></div>

             <h1>{count}</h1>

             <button onClick={increase}>increase</button>
             <button onClick={decrease}> decrease </button>

             <button onClick={()=>setCount(count+1)}>increase 2</button>
             <button onClick={()=>setCount((pre)=>pre-1)}>decrease 2</button>

             <button onClick={()=>setCount(100)}>reset</button>



             {
               isHello ? <Hello/> : <Hi/>
              }

              <button onClick={()=> setIsHello(!isHello)}>change</button>
    </>
  )
}

export default App

