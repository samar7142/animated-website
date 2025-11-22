import React from 'react'
import Video from '../components/home/Video'
import HomeTop from '../components/home/HomeTop'
import HomeBottom from '../components/home/HomeBottom'

const Home = () => {
  return (
    <div className='text-white'>
        <div className='w-screen h-screen fixed'>
            <Video />
            <div className='relative h-screen w-screen flex flex-col justify-between'>
                <HomeTop />
                <HomeBottom />
            </div>
        </div>

    </div>
    
  )
}

export default Home