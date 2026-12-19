
import useFetch from '../custom/useFetch'

const ProductPage = () => {

         let data  = useFetch("https://fakestoreapi.com/products")
         console.log(data)

  return (
    <div className='productContainer'>
        {
             data.map((ele)=>{
                return <div key={ele.id} className='productCard'>
                       <p>{ele.title}</p>
                </div>
             })
        }
    </div>
  )
}

export default ProductPage