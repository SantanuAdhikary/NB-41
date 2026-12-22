import React, { useMemo, useState } from 'react'

const About = () => {

   let [number,setNumber] = useState(0)

   let [count , setCount] = useState(0)

  //  let calculateSquare = (number)=>{
  //        console.log("calculating squre......")
  //        return number * number ; 
  //  }

  //  let square = calculateSquare(number)

  let square = useMemo(()=>{
           console.log("calculating squre......")
         return number * number ; 
  },[number])

  return (
    <div className='about'>

    <header>

       <h1> number is {number} <br /> square is {square}</h1>

      <button onClick={()=>setNumber(number + 1)}>increase number</button>
    </header>

     <article>

      <h1>count is {count}</h1>
      <button onClick={()=>setCount(pre=>pre+1)}>increase</button>
      <button onClick={()=>setCount(pre=>pre-1)}>decrease</button>
     </article>


    </div>
  )
}

export default About