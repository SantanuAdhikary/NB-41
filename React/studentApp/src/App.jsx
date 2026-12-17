import React from 'react'
import {BrowserRouter,Route,Routes,Link} from "react-router-dom"
import Students from './pages/Students'
import AddStudent from './pages/AddStudent'
import EditStudent from './pages/EditStudent'
import Student from './pages/Student'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <>
       <BrowserRouter>

         <nav>
            <h1>studentApp</h1>
            <ul>
                <Link to="/students">displayStudents</Link>
                <Link to="/">addStudents</Link>
            </ul>
         </nav>
          <Routes>    
                 <Route path='/' element={<AddStudent/>}></Route>
                 <Route path='/students' element={<Students/>}></Route>
                 <Route path='/students/:id' element={<Student/>}></Route>
                 <Route path='/edit/:id' element={<EditStudent/>}></Route>
          </Routes>

           <ToastContainer />
       </BrowserRouter>
    </>
  )
}

export default App