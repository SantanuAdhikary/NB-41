import React, { useState } from 'react'

const App = () => {

    let [task,setTask] = useState("")
    let [todos , setTodos] = useState([])
    let [editIndex,setEditIndex] = useState(null)


   
    let handleClick =()=>{

        task = task.trim();

        if(task==="")
            return alert("please add some task")

        if(todos.includes(task))
            return alert("duplicate is not allowed")

       
        if(editIndex == null)
            setTodos([...todos,task])
        else{
            let arr = [...todos]
            arr[editIndex] = task
            setTodos(arr)
            setEditIndex(null)
        }
      


        setTask("")
    }

    let handleDelete =(index)=>{

        let filteredArr = todos.filter((ele,ind)=> ind!=index)
        setTodos(filteredArr)
    }

    let handleEdit =(index)=>{
        let ele = todos[index]
        setTask(ele)
        setEditIndex(index)
    }
  return (

    <>

       <nav>
           <h1>todoApp</h1>
           <button>start</button>
       </nav>

       <main>
            <header>
                 <input type="text" placeholder='enter ur task' value={task} onChange={(e)=>setTask(e.target.value)}/>
                 <button onClick={handleClick}>
                    {editIndex ? "update"  : "add"}
                 </button>
            </header>

            <section>

                {
                    todos.map((ele,index)=>{
                        return <li key={index}>
                            {ele}
                            <button onClick={()=>handleEdit(index)}>edit</button>
                            <button onClick={()=>handleDelete(index)}>delete</button>
                        </li>
                    })
                }

            </section>
       </main>
    </>
  )
}

export default App