
import React from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Marriage from './pages/Marriage'

const App = () => {
  let isLoading = false
  let isError = false 
  let isUser = true 

  let subjects = ["html","css","js","react"]

  let names = []

  let age = 3

  if(isLoading) 
    return <>
            <h1>Loding the page</h1>
            <button>refresh</button>
          </>

  if(isError)
    return <>
              <h1>404 Not Found</h1>
              <button>try again</button>
           </>

  return (
    <>
      <h1>conditional rendering</h1>
   
       <ol>
          {
           subjects.length > 0 ? 
                              subjects.map((subject,index)=>{
                                    return <li key={index}> {subject} </li>
                              })
                              : 
                              <h1>array is empty</h1>
          }
       </ol>


       { isUser ? <Login/> : <Signup/>}

       <ul>
            {
              names.length > 0 && 
                                names.map((name,index)=>{
                                    return <li key={index}> {name}</li>
                                })
                               
            }
       </ul>


       {
         age >= 21 ? <Marriage/> : <h2> wait</h2>
       }



    </>
  )
}

export default App