import React, { useEffect, useState } from 'react'

const App = () => {

  let [weather,setWeather] = useState(null)
  let [search , setSearch] = useState("")
  let [query , setQuery] = useState("chennai")

  const key = "ef5b95d8355e3f0dba83ba065f29f15a"

  let handleClick = ()=>{
         setQuery(search)
         setSearch("")
  }

  let fetchData = async()=>{
    try{
          let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=${key}`)
          let data = await res.json();
          console.log(data)
          setWeather(data);
    }
    catch(err)
    {
      console.log(err)
    }
  }

  useEffect(()=>{
    fetchData()
  },[query])


  return (
    <main>       
        <nav>
            <h1>weatherApp</h1>
        </nav>

        <div className="outer">
            <header>
               <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='enter place name' />
               <button onClick={handleClick}>search</button>
            </header>

           <div className="inner">

  
                <h1>{query}</h1>
                <h1>{weather.main.temp} &deg;C</h1>

                <section>
                    <div className="box">
                       <p>min temp</p>
                       <p>{weather.main.temp_min} &deg;C</p>
                    </div>
                    <div className="box">
                       <p>max temp</p>
                       <p>{weather.main.temp_max} &deg;C</p>
                    </div>
                    <div className="box">
                       <p>wind speed</p>
                       <p>{weather.wind.speed} km/hr</p>
                    </div>
                    <div className="box">
                       <p>humidity</p>
                       <p>{weather.main.humidity} %</p>
                    </div>
                </section>
           </div>
        </div>
    </main>
  )
}

export default App
// dd04268601c8ca0f81a6b21277402d5e

