
let Navbar =()=>{

    let logo = "myApp"
    return(
        <nav>
             <h1> {logo} </h1>
             
             <div className="right">
                  <button>login</button>
                  <button>logout</button>
             </div>
        </nav>
    )
}

export default Navbar