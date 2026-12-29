import axios, { getAdapter } from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {

  let [allExpences,setAllExpences] = useState([])
  let [expence, setExpence] = useState({

       expenceName : "",
       amount : "",
       category : "",
       time : ""
  })

  let {expenceName,amount,category,time} = expence
  

  let handleChange =(e)=>{
    let {name , value} = e.target 
    setExpence({...expence,[name] : value})
  }


  let handleSubmit = async(e)=>{
      e.preventDefault();

      try{


        console.log(expence);
  
        await axios.post("http://localhost:3000/expences",expence)
        getData()
        console.log("added")
        setExpence({
  
         expenceName : "",
         amount : "",
         category : "",
         time : ""
    })
      }
      catch(err)
      {
         console.log(err)
      }
  }
  let getData = async()=>{

     try{
          let res =  await axios.get("http://localhost:3000/expences")
          setAllExpences(res.data)
     }
     catch(err)
     {
          console.log(err)
     }
  }

  useEffect(()=>{
    console.log("hi")
    getData()
  },[])

  let handleDelete = async(id)=>{

    try{
           await axios.delete(`http://localhost:3000/expences/${id}`)
           getData()
    }
    catch(err)
    {
      console.log(err)
    }
  }

  return (
    <main>
 
       <h1> expence tracker</h1>

       <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='expence name' name="expenceName" value={expenceName} onChange={handleChange}/>
        <input type="number" placeholder='amount' name="amount" value={amount} onChange={handleChange}/>
        <select name="category" id="" onChange={handleChange} value={category}>
          <option value="">select one opion</option>
          <option value="food">food</option>
          <option value="transport">transport</option>
          <option value="entertainment">entertainment</option>
          <option value="other">other</option>
        </select>
        <input type="date" name="time" value={time} id="" onChange={handleChange} />
        <button>add expence</button>
       </form>

       <table>
          <thead>
               <tr>
                  <th>Expence Name</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Action</th>

               </tr>
          </thead>

          <tbody>

            {
               allExpences.map((ele)=>{
                return <tr key={ele.id}>
                     <td>{ele.expenceName}</td>
                     <td>{ele.amount}</td>
                     <td>{ele.category}</td>
                     <td>{ele.time}</td>
                     <td>
                        <button>edit</button>
                        <button onClick={()=>handleDelete(ele.id)}>delete</button>
                     </td>

                </tr>
               })
            }
             
          </tbody>
       </table>

    </main>
  )
}

export default App