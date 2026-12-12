import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    let [email,setEmail] = useState("")
    let [password , setPassword] = useState("")

     let navigate  =  useNavigate()

    let handleSubmit =(e)=>{
        e.preventDefault();
        console.log({email, password})

        if(email === "admin@gmail.com" && password === "12345")
        {
            alert("login done")
            navigate("/home")
        }
        else{
            alert("wrong credentials")
        }
     }
  return (
    <div className='login'>
        <h1>Login Page</h1>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" placeholder='ur email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <input type="text" placeholder='ur password' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
            <button>login</button>
        </form>
    </div>
  )
}

export default Login