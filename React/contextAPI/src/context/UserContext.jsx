
import { createContext, useState } from "react";

export let userContext = createContext()

let UserProvider = ({children})=>{
       let [count,setCount] = useState(0)

       let increase = ()=>{
          setCount(count + 1)
       }

       let decrease = ()=>{
        setCount(count-1)
       }
    return(
        <userContext.Provider value={{userName : "rohit",userAge : 35,married : "no",count,increase,decrease}}>

            {children}

        </userContext.Provider>
    )
}

export default UserProvider;