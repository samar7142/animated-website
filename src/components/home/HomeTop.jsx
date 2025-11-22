import React from 'react'
import Video from './Video'
import InlineVideo from './InlineVideo'

const HomeTop = () => {
  return (
    <div className='font-[font1] pt-5 text-center'>
        <div className='text-[9.5vw] leading-[8vw] justify-center flex items-center uppercase' >
            The spark for
        </div>
        <div className='text-[9.5vw] leading-[8vw] justify-center flex items-center uppercase' >
            All
            <div className='h-[8vw] rounded-full -mt-5 w-[16vw] overflow-hidden'>
                <InlineVideo />
            </div>
            Things
        </div>
        <div className='text-[9.5vw] leading-[8vw] justify-center flex items-center uppercase' >
            creative
        </div>
    </div>
  )
}

export default HomeTop