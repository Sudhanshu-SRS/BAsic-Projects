import React from 'react'
import { Outlet, useNavigate } from 'react-router'

const About = () => {
    let navigate=useNavigate()
  return (
    <div className='p-2 ' >
        <h1>About</h1>
        <button className='bg-blue-300 p-2 rounded'  onClick={navigate("/about/usenavigate")}>UseNavigate Se Dikhao</button>
        <Outlet/>
    </div>
  )
}

export default About