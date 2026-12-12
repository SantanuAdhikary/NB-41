import React, { useEffect } from 'react' 

const Hello = () => {

    useEffect(()=>{
        console.log("Hello component is mounted (loaded)")

      let x =  setInterval(() => {
            
            console.log("hello")
        }, 1000);
        
        return ()=>{
              console.log("Hello component is unmounted (removed)")

              clearInterval(x)
        }

    },[])

  return (
    <div>
        <h2> I'm Hello Component</h2>
    </div>
  )
}

export default Hello