import React from 'react'
import StaticRef from './components/StaticRef'
import ReactHookForms from './components/ReactHookForms'

const App = () => {
  return (
    <div className='h-screen bg-gray-300 p-4 grid grid-cols-2 items-start' >
      
      <StaticRef/>
      <ReactHookForms/>
    </div>
  )
}

export default App