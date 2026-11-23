
const Product = (props)=>{
    console.log(props)

    const {name,price,ratings,photo} = props
    return(
        <div className="products">

           <img src={photo} alt="" />
            <h1>{name}</h1>
            <h2>{price} Rs.</h2>
            <h3>{ratings} ⭐</h3>
             
        </div>
    )
}

export default Product