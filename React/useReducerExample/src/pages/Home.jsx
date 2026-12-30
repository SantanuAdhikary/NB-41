import React, { useState } from 'react'

const Home = () => {

  let [count,setCount] = useState(0)

  return (
    <main>

        <section>
               <h1>{count}</h1>
               <article>
                  <button onClick={()=>setCount(count+1)}>increase</button>
                  <button onClick={()=>setCount(pre=>pre-1)}> decrease</button>
                  <button onClick={()=>setCount(0)}>reset</button>
               </article>
        </section>

    </main>
  )
}

export default Home