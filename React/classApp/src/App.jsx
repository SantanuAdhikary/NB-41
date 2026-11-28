import React, { Component } from 'react'
import Navbar from './components/Navbar'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Signup from './components/Signup'
import Login from './components/Login'
import Home from './components/Home'


class App extends Component {
  render() {
    return (
      <>

        <BrowserRouter>
              <Navbar/>
           <Routes>
              <Route path='/' element={<Signup/>}></Route>
              <Route path='/login' element={<Login/>}></Route>
              <Route path='/home' element={<Home/>}></Route>
           </Routes>
        </BrowserRouter>

         
      </>
    )
  }
}

export default App