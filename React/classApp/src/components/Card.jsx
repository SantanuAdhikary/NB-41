import React, { Component } from 'react'

export default class Card extends Component {

  constructor(props)
  {
       super(props)
       console.log(props)
  }

  handleClick(item){
       alert(`${item} added into cart`)
  }

  render() {
    
    return (
      <div className='card'>

             <h2>{this.props.itemName}</h2>
             <h2>{this.props.price} Rs.</h2>
             <h2>{this.props.rating} ⭐</h2>
             <button onClick={()=>this.handleClick(this.props.itemName)}>add to cart</button>
      </div>
    )
  }
}
