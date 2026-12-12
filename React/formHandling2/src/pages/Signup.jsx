import React, { useState } from 'react'

const Signup = () => {

    let [emp , setEmp] = useState({
        ename : "",
        eid : "",
        sal : "",
        dept : "",
        email : ""
    })

    let {ename , eid, sal,dept,email} = emp;

    let handleChange = (e)=>{

        let {value , name} = e.target
        setEmp({...emp,[name]: value})  
    }

    let handleSubmit =(e)=>{
        e.preventDefault();
        console.log(emp)

    setEmp({ ename : "",eid : "",sal : "",dept : "",email : ""})
    }
  return (
    <main>
        <h1>signup page</h1>
        <form action="" onSubmit={handleSubmit}>
            <label htmlFor="">ename</label>
            <input 
               value={ename}
               name='ename' 
               onChange={handleChange}
                type="text" 
                placeholder='enter ur name'
             />

            <label htmlFor="">eid</label>
            <input type="text" placeholder='enter ur eid' value={eid} name='eid'  onChange={handleChange}/>

            <label htmlFor="">email</label>
            <input type="text" placeholder='enter ur email' value={email} name='email'  onChange={handleChange}/>
            
            <label htmlFor="">sal</label>
            <input type="text" placeholder='enter ur sal' value={sal} name='sal'  onChange={handleChange}/>

            <label htmlFor="">dept</label>
            <input type="text" placeholder='enter ur dept'value={dept} name='dept'  onChange={handleChange} />

           <button>register</button>

        </form>

    </main>
  )
}

export default Signup