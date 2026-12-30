import React, { useReducer } from 'react'

const About = () => {


    let reducer = (state , action)=>{

         if(action.type == "Increment")
          return {...state,count : state.count + 1}

         if(action.type == "Decrement")
          return {...state,count : state.count - 1}

         if(action.type == "changeName")
         return {...state,sname : "virat"}

         if(action.type == "changeBg")
         return {...state,isDark : !state.isDark}

         if(action.type == "Reset")
          return initialValue
    }

    let initialValue = {
      count : 0,
      sname : "rohit",
      isDark : false
    }

      let [state , dispatch]   = useReducer(reducer , initialValue)


  return (
    <main>

       <section className={state.isDark ? "dark" : "light"}>
             <h1>{state.count}</h1>
             <h2>{state.sname}</h2>
             <article>
              <button onClick={()=>dispatch({type : "Increment"})}>increase</button>
              <button onClick={()=>dispatch({type : "Decrement"})}>decrease</button>
              <button onClick={()=>dispatch({type : "changeName"})}>changeName</button>
              <button onClick={()=>dispatch({type : "changeBg"})}>changeBg</button>
              <button onClick={()=>dispatch({type : "Reset"})}>reset</button>
             </article>
       </section>

    </main>
  )
}

export default About