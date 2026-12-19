import React from 'react'
import {BrowserRouter,Routes,Route, Link} from "react-router-dom"
import ProductPage from './pages/ProductPage'
import About from './pages/About'
import UserPage from './pages/UserPage'

const App = () => {
  return (
    <>
           <BrowserRouter>
               <nav>
                 <h2>app</h2>
                   <ul>
                       <Link to="/">products</Link>
                       <Link to="/users">users</Link>
                       <Link to="about">About</Link>
                   </ul>
               </nav>
                <Routes>
                   <Route path='/' element={<ProductPage/>}></Route>
                   <Route path='/users' element={<UserPage/>}></Route>
                   <Route path='/about' element={<About/>}></Route>
                </Routes>
           </BrowserRouter>
            
    </>
  )
}

export default App