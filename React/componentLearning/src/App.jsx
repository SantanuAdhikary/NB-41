import About from "./About"
import Contact from "./Contact"
import Footer from "./Footer"
import Navbar from "./Navbar"


let App = ()=>{
  return (
    <div>

        <Navbar/>

        <main>
            <About/>
            <Contact/>
        </main>

        <Footer/>
    </div>
  )
}

export default App