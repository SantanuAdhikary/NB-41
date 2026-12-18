import React from 'react'
import useFetch from '../custom/useFetch'

const UserPage = () => {

    let data= useFetch("https://api.github.com/users")
    console.log(data)
  return (
    <div>UserPage</div>
  )
}

export default UserPage