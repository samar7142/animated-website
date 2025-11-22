import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottom = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-3 ' >
      <div className='border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] h-25 flex items-center px-10 border-white rounded-full uppercase'>
        <Link className='text-[6vw] mt-3' to='/project'>Projects</Link>
      </div>
      <div className='border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] h-25 flex items-center px-10 border-white rounded-full uppercase'>
        <Link className='text-[6vw] mt-3' to='/agence'>Agence</Link>
      </div>
    </div>
  )
}

export default HomeBottom