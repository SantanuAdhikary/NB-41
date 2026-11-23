
let App = ()=>{

  let captain = "dhoni"
 
  return(
   
    <div>

       <main>
       
          <div className="left">

                   <h3>THE LEGEND OF INDIAN CRICKET</h3>

                   <h1> <span>MS</span> {captain.toUpperCase()} </h1>

                   <h2> Captain Cool | The Finisher | The Legend </h2>

                   <p>Mahendra Singh Dhoni is one of the greatest cricket captains in the history of Indian cricket. Known for his calm attitude, powerful finishing and outstanding leadership, he inspired millions of cricket fans. His legacy will live forever in the hearts of Indians.</p>

                   <button>Explore His Journey</button>
          </div>

          <div className="right">

                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8KkJv03ZxlFq6nUZvIUJWpCRmWgU77I9GMklcfCArMmceqCb7OajXYOY&s=10" alt="" />
          </div>
         
       </main>

    </div>
  )   
}

export default App;