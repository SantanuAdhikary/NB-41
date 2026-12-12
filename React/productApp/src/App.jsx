import {BrowserRouter , Route,Routes} from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import User from './pages/User'

const App = () => {
  return (
    <>

       <BrowserRouter>
          <Routes>
              <Route path='/' element={<Login/>}></Route>
              <Route path='/home' element={<Home/>}></Route>
              <Route path='/users' element={<User/>}></Route>
          </Routes>
       </BrowserRouter>

    </>
  )
}

export default App


// https://api.github.com/users