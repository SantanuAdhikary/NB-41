import React, { useContext, useState } from 'react'
import { userContext } from '../context/UserContext'


const Home = () => {

   let {userName , count,increase}  = useContext(userContext)


  return (
    <div>
        <h1>Home component</h1>
        <h2>user name is : {userName}</h2>

        <h2>{count}</h2>
        <button onClick={increase} >increase</button>
    </div>
  )
}

export default Home