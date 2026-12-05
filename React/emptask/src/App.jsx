import React, { useState } from 'react'

const App = () => {

  let [ename , setEname] = useState("")
  let [eid , setEid] = useState("")
  let [sal , setSal] = useState("")
  let [dept , setDept] = useState("")
  let [editId,setEditId] = useState(null)

  let [employees , setEmployees] = useState([])

  let handleSubmit =(e)=>{
    e.preventDefault();

    // adding 

    if(editId === null)
    {

      let emp = {
        id : Date.now(),
        ename : ename , 
        eid : eid,
        sal : sal,
        dept : dept
      }
      console.log(emp)
      setEmployees([...employees,emp])
    }
    else{
                   // edit 
      let index = employees.findIndex((ele)=> ele.id == editId)

      copy[index] = {
        id:editId,
        eid : eid,
        dept : dept,
        sal : sal,
        ename : ename
      }
      setEmployees(copy)
    }

    console.log("form is submitted")
    setDept("")
    setEid("")
    setEname("")
    setSal("")
  }

  let handleDelete = (id)=>{

    console.log(id)

    let filteredEmp = employees.filter((ele)=> ele.id != id)
    setEmployees(filteredEmp)

  }

  let handleEdit = (id)=>{

    console.log(id)

    setEditId(id);

    let editEmp = employees.find((ele)=>ele.id == id)
    console.log(editEmp)

    setEname(editEmp.ename)
    setDept(editEmp.dept)
    setSal(editEmp.sal)
    setEid(editEmp.eid)

  }

  return (
    <main>

      <div className='left'>

           <h1>Manage Employee</h1>

           <form action="" onSubmit={handleSubmit}>
              <input type="text" placeholder='enter emp name' value={ename} onChange={(e)=>setEname(e.target.value)} required/>
              <input type="text" placeholder='enter emp id' value={eid} onChange={(e)=>setEid(e.target.value)} required/>
              <input type="text" placeholder='enter sal' value={sal} onChange={(e)=>setSal(e.target.value)}  required/>
              <input type="text" placeholder='enter dept' value={dept} onChange={(e)=>setDept(e.target.value)} required />
              <button>submit</button>
           </form>    
      </div>

      <div className='right'>
         <h1>emp details</h1>
         <table>
            <thead>
               <tr>
                  <th>ename</th>
                  <th>eid</th>
                  <th>sal</th>
                  <th>dept</th>
                  <th>edit</th>
                  <th>delete</th>
               </tr>
            </thead>
            <tbody>

                {
                  employees.map((ele)=>{
                    return <tr key={ele.id}>
                        <td>{ele.ename}</td>
                        <td>{ele.eid}</td>
                        <td>{ele.sal}</td>
                        <td>{ele.dept}</td>
                        <td> <button className='edit' onClick={()=>handleEdit(ele.id)} >edit</button></td>
                        <td> <button className='delete' onClick={()=>handleDelete(ele.id)}>delete</button></td>                       
                    </tr>
                  })
                }
            </tbody>
         </table>
      </div>

    </main>
  )
}

export default App