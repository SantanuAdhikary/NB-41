import React from 'react'
import useFetch from '../custom/useFetch'

const UserPage = () => {

    let data= useFetch("https://api.github.com/users")
    console.log(data)
  return (
    <div className='userContainer'>
       {
        data.map((user)=>{
           return <div key={user.id} className='userCard'>
                  <img src={user.avatar_url} alt="" />
                  <h3>{user.login}</h3>
           </div>
        })
       }
    </div>
  )
}

export default UserPage