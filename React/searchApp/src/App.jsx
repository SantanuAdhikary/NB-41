import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from "axios"

const App = () => {

  let [products , setProducts] = useState([])
  let [search , setSearch] = useState("")

  let getData = async()=>{
    try{
           let res = await axios.get("https://fakestoreapi.com/products")
           
           setProducts(res.data)
    }
    catch(err)
    {
      console.log(err)
    }
  }

  useEffect(()=>{
      getData()
  },[])



  let filteredProducts = products.filter((ele)=> ele.title.toLowerCase().includes(search.toLowerCase()))
  console.log(filteredProducts)
   
  return (
   <>

    <header>
                 <input type="text"  placeholder='search product' value={search} onChange={(e)=>setSearch(e.target.value)}/>
    </header>
    <main>

       {
         filteredProducts.map((product)=>{
            return <div key={product.id} className='card'>
                  <img src={product.image} alt="" />
                  <p>{product.title}</p>
                  <p>{product.price}</p>
                  <p>{product.rating.rate}</p>

            </div>
         })
       }

    </main>
   </>
  )
}

export default App