import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddStudent = () => {

    let [students , setStudents] = useState({
        sname : "",
        email: "",
        phNo : "",
        gender : "",
        age : "",
        stream : "",
        sem : ""
    })


    let {sname , email,phNo,gender,age,stream,sem} = students

    const navigate = useNavigate()

    let handleChange = (e)=>{

             let {value , name} = e.target

             setStudents({...students, [name]:value})
    }

    let handleSubmit = async (e)=>{

        e.preventDefault()

        try{

              console.log(students)

              await axios.post("http://localhost:3000/students",students)

                 toast.success("student data added " ,{
                        autoClose : 500
                       })

                navigate("/students")

                setStudents({
                    sname : "",
                    email: "",
                    phNo : "",
                    gender : "",
                    age : "",
                    stream : "",
                    sem : ""
                })
        }
        catch(err)
        {
            console.log(err)
        }

      
    }
  return (
    <div className='addContainer'>
           
           <h1>Add Students</h1>

           <form action="" onSubmit={handleSubmit}>

               <input type="text" value={sname} name="sname" placeholder='enter ur name' onChange={handleChange} required/>
               <input type="text" value={email} name="email" placeholder='enter ur email' onChange={handleChange}  required/>
               <input type="text" value={phNo} name="phNo" placeholder='enter ur phNo' onChange={handleChange} required/>
               <input type="text" value={gender} name='gender' placeholder='enter ur gender' onChange={handleChange} required/>
               <input type="text" value={age} name='age' placeholder='enter ur age' onChange={handleChange} required/>
               <input type="text" value={stream} name='stream' placeholder='enter ur stream' onChange={handleChange} required/>
               <input type="text" value={sem} name='sem' placeholder='enter ur sem' onChange={handleChange} required/>
               <button>register</button>
           </form>
    </div>
  )
}

export default AddStudent