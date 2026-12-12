import { useRef, useState } from "react"
import Hello from "./components/Hello"


const App = () => {

     let [isDark , setIsDark] = useState(false)
  
     let heading  = useRef()

     let changeColor =()=>{

      console.log(heading)
      console.log(heading.current)

      heading.current.style.color = "red"
     }

     let vdo = useRef()

     let playVdo =()=>{

        console.log(vdo.current)
        vdo.current.play()
      }
      let pauseVdo = ()=>{
       vdo.current.pause()

     }




     let num = useRef(20)

     let increase =()=>{
      
        num.current = num.current + 1 

        console.log(num.current)
     }

     let ename = useRef()
     let phNo = useRef()
     let email = useRef()


     let handleSubmit =(e)=>{
         e.preventDefault()

         console.log(ename.current.value)
         console.log(phNo.current.value)
         console.log(email.current.value)
        console.log("form is submitted")
     }

  return (
    <div className={isDark ? "dark" : "light"}>
       <h1  ref={heading}> useRef Example</h1>

      <button onClick={changeColor}>change color </button>


     <section>

        <video  ref={vdo} src="https://www.w3schools.com/html/mov_bbb.mp4"></video>
        <button onClick={playVdo}>play</button>
        <button onClick={pauseVdo}>pause</button>
     </section>

      <button onClick={()=>setIsDark(!isDark)}>{isDark ? "light" : "dark"}</button>


  

        <button onClick={increase}>increase</button>


        <h1>form handling</h1>

        <form action="" onSubmit={handleSubmit}>
          <input type="text" placeholder="enter ur name" ref={ename}/>
          <input type="text" placeholder="enter ur phNo" ref={phNo}/>
          <input type="text" placeholder="enter ur email" ref={email}/>
          <button>submit</button>

        </form>

    </div>
  )
}

export default App