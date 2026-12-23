import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Detail from '../Pages/Detail'
import UseNavigate from '../Pages/UseNavigate'

const AppRoutes = () => {
  return (
    <div>
        
        <Routes>
            <Route path='/' element={<Home/>}>
            <Route path='detail' element={<Detail/>}/>
            </Route>
            <Route path='/about' element={<About/>}>
            <Route path='usenavigate' element={<UseNavigate/>}/>
            </Route>
            <Route path='contact' element={<Contact/>}/>
        </Routes>

    


    </div>
  )
}

export default AppRoutes