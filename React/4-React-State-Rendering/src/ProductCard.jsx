import React from 'react'

const ProductCard = ({product,dele}) => {
   
  return (
    <div className=' border-red-300 border-2 flex flex-col gap-2 p-0.5 justify-center'>
        <div className='w-40'>
            <img src={product.url} alt={product.name} />
        </div>
        <div className='flex flex-col items-center '>
            <h3 className='font-extrabold text-shadow-amber-300 hover:bg-pink-400'>{product.name}</h3>
            <p className='text-sm font-bold'>{product.disc.substring(0,20)}</p>
            <h6 className='text-green-500'>${product.price}</h6>
            <button className='bg-red-600 p-2 rounded-2xl text-white font-extrabold' onClick={()=>dele(product.id)}>Delete</button>
        </div>
    </div>
  )
}

export default ProductCard               