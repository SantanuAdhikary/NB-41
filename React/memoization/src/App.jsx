import React from 'react'
import {BrowserRouter,Routes,Route,Link, NavLink} from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
const App = () => {


  return (
    <>
      <BrowserRouter>
             <nav>
                  <h2>Memoization</h2>
                   <ul>
                      <NavLink to="/">home</NavLink>
                      <NavLink to="/about">about</NavLink>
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