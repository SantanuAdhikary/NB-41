import React, { use, useEffect, useState } from 'react'

const Home = () => {

    let [products,setProducts] = useState([])
    let [currentPage,setCurrenPage] = useState(1)

    let getData = async()=>{
        try{
                let res =await fetch("https://fakestoreapi.com/products")
                let data = await res.json();
                console.log(data)
                setProducts(data);
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        getData();
    },[])


    // ! Pagination
    
    const perPageData = 3 

    const endIndex = currentPage * perPageData ; 
    const startIndex = endIndex - perPageData

    const lastPage =  Math.ceil( products.length / perPageData)

    const currentProducts = products.slice(startIndex,endIndex)


  return (

    <>

    <main>
        
        {
            currentProducts.map((product)=>{
                return <div className='card' key={product.id}>
                     <img src={product.image} alt="product image" />
                     <p>{product.title}</p>
                     <p>{product.price}</p>
                     <p>{product.rating?.rate}</p>
                </div>
            })
        }

    </main>

        <footer>
              <button 
                      onClick={()=>setCurrenPage(currentPage -1)} 
                       disabled={currentPage==1}
                >
                   previous
                 </button>

               <span> {currentPage} / {lastPage}</span>
               
              <button onClick={()=> setCurrenPage(currentPage+1)} disabled={currentPage == lastPage}>
                next
              </button>
        </footer>
    </>
  )
}

export default Home