import React, { useEffect, useState } from 'react'

const App = () => {

   let [news , setNews] = useState([]);
   let [category , setCategory] = useState("general")

   let getData = async()=>{
     try{
              let res = await fetch(`https://newsapi.org/v2/top-headlines?category=${category}&apiKey=6931ec7045f0462091e4e5c1434e17cc`)
              let data = await res.json()
              console.log(data)
              if(data.status == 'ok')
                setNews(data.articles)
     }
     catch(err){
       console.log(err)
     } 
   }

    useEffect(()=>{
      getData()
    },[category])

  return (
    <>
     <nav>
         <h1>newsApp</h1>
         <ul>
            <li onClick={()=> setCategory("business")}>business</li>
            <li onClick={()=>setCategory("entertainment")}> entertainment </li>
            <li onClick={()=>setCategory("health")}>health</li>
            <li onClick={()=>setCategory("science")}>science</li>
            <li onClick={()=>setCategory("sports")}>sports</li>
            <li onClick={()=>setCategory("technology")}>technology</li>
         </ul>
     </nav>

     <main>

      {
         news.map((ele , index)=>{
          return <div className='card' key={index}>
                  <img src={ele.urlToImage} alt="" />
                 <h3>{ele.title}</h3>
                 <p>{ele.description}</p>
                 <p>{ele.content}</p>
                 <p>  {new Date(ele.publishedAt).toLocaleString()}</p>
          </div>
         })
      }
       
     </main>

    </>
  )
}

export default App