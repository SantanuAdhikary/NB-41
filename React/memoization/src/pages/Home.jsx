import React, { useCallback, useState } from 'react'
import Card from '../component/Card'

const Home = () => {
    let [count,setCount] = useState(0)

    // let work = ()=>{
    //     console.log("he loves to work")
    // }

    let work = useCallback(()=>{
         console.log("he loves to work")
    },[])

  return (
    <main>

           <Card userName={"john"} userAge={10} work={work}/>

           <div className="counter">
               
                <h2> {count}</h2>
                <button onClick={()=> setCount(pre=>pre+1)}>increase</button>
           </div>

    </main>
  )
}

export default Home