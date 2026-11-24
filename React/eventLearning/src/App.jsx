
const App = () => {

  let display = ()=>{
    alert("this is cliked event")
  }

  let wish = (user)=>{
      alert(`good morning ${user}`)
  }
  
  let handleClick =(e)=>{
    console.log(e)
    console.log(e.type)
    console.log(e.target)
    console.log("it is click event")
  }


  let handleChange =(e)=>{
    console.log(e.target.value)
    console.log("text chnaged")
  }

  let handleFocus =()=>{
   console.log("input is focused")
  }

  let handleBlur =()=>{
    console.log("input is blured")
  }

  let handleSubmit =(e)=>{
    e.preventDefault();
    console.log("form is submitted")
  }

  let handleKeyDown =()=>{
    console.log("key is down")
  }
  let handleKeyUp =()=>{
    console.log("key is up")
  }

  return (
    <div>
       <h1> Event Learning</h1>

       <button onClick={display}>click event</button>

       <button onClick={()=>display()}>click with cb</button>

       <button onClick={()=>wish("rahul")}>wishing msg</button>

       <button onClick={handleClick}>click event</button>

       <input 
        type="text"
        placeholder="enter ur name" 
        onChange= {handleChange} />

        <input 
        type="text"
        onFocus={handleFocus}
        onBlur={handleBlur}

         />

         <form action="" onSubmit={handleSubmit}>
            
              <button>submit</button>
         </form>

         <input
          type="text"
           placeholder="type something" 
           onKeyUp={handleKeyUp} 
           />
           
           <input 
           type="text" 
            onKeyDown={handleKeyDown} />
    </div>
  )
}

export default App