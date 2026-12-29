import React, { useContext } from 'react'
import { userContext } from '../context/UserContext'

const About = () => {

    let {userAge,userName , decrease} =  useContext(userContext)
  return (
    <div>
        <h1>this is about component</h1>
        <h2>user name is : {userName}</h2>
        <h2>user age is : {userAge}</h2>

        <button onClick={decrease}>decrease</button>
    </div>
  )
}

export default About