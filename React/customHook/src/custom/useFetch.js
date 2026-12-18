import { useEffect, useState } from "react"

const useFetch = (api)=>{

    let [data, setData] = useState([])
    
    let getData = async()=>{
        try{
                  let res = await fetch(api)
                  let res2 = await res.json()
                  console.log(res2)
                  setData(res2)
        }
        catch(err){
                console.log(err)
         }
     }

     useEffect(()=>{
          getData()
     },[])

     return  data
}

export default useFetch;