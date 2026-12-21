import React, { useEffect } from 'react'

const Card = (props) => {

    useEffect(()=>{
        console.log("card component loaded on page")
    })

  return (
    <div className='card'>

         <h2> I am card</h2>
         <h2> {props.userName}</h2>
         <h2> {props.userAge}</h2>

    </div>
  )
}

export default React.memo(Card)