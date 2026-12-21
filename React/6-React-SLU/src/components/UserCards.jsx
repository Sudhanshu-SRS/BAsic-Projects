import React from 'react'

const UserCards = ({users}) => {
  return (
    <div className='p-4 flex flex-col border rounded-2xl gap-2 '>
        <div className='w-50 h-50 rounded overflow-hidden'>
            <img className='w-full h-full ' src={users.img} alt="" />
        </div>
        <div >
            <h1>{users.names}</h1>
            <p>{users.email}</p>

        </div>
        <button>Delete</button>
    </div>
  )
}

export default UserCards