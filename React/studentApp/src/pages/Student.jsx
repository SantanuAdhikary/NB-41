import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Student = () => {

    let [student , setStudent] = useState({})
    const {id} = useParams()
    console.log(id)

    let getStudent =async()=>{

        try{
               let res  =   await axios.get("http://localhost:3000/students")
            //    console.log(res.data)
               let allStudents = res.data;
               let std = allStudents.find((ele)=> ele.id == id)
            //    console.log(std)
               setStudent(std)
        }
        catch(err)
        {
            console.log(err)
        }
    }

    useEffect(()=>{
          getStudent()
    },[])

  return (

     <div className='studentPage'>

            <div className='stuCard'>

                <h2>{student.sname}</h2>
                <h2>{student.email}</h2>
                <h2>{student.phNo}</h2>
                <h2>{student.age}</h2>
                <h2>{student.stream}</h2>
                <h2>{student.sem}</h2>

            </div>
     </div>
  )
}

export default Student