import React from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './Routes/AppRoutes'

const App = () => {
  return (
    <div>
      <div className='p-2'><Navbar/></div>
      <AppRoutes/>
    </div>
  )
}

export default App