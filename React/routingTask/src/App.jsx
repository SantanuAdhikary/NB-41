
import React from 'react'
import {BrowserRouter , Routes,Route,Link} from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
import Admission from './pages/Admission'

const App = () => {
  return (
    <>

      <BrowserRouter>
         <nav>
            <h1>New Horizon</h1>
            <ul>
               <Link to="/">home</Link>
               <Link to="/about">about</Link>
               <Link to="/admission">admission</Link>

            </ul>

            <button>
              apply
            </button>
         </nav>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/about' element={<About/>}></Route>
            <Route path='/admission' element={<Admission/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App