import React from 'react'

import {BrowserRouter,Routes,Route,Link} from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
const App = () => {
  return (
    <>
       <BrowserRouter>

          <nav>
             <h1>stateManagement</h1>
          <ul>
             <Link to="/">useState</Link>
             <Link to="/about">useReducer</Link>
          </ul>
          </nav>
          <Routes>
            <Route path='/' element={<Home/>}></Route>
           <Route path='/about' element={<About/>}></Route>
          </Routes>
       </BrowserRouter>
    </>
  )
}

export default App