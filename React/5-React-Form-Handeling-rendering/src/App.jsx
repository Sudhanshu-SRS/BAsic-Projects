import React from 'react'
import BruteForceForm from './BruteForceForm'
import BetterApprochForm from './BetterApprochForm'
import OptimizedForm from './OptimizedForm'

const App = () => {

   

  return (


    <div className='grid grid-cols-3 gap-2 p-2'>
        <BruteForceForm />
        <BetterApprochForm/>
        <OptimizedForm/>
    </div>
  )
}

export default App