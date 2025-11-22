import React from 'react'

const InlineVideo = () => {
  return (
    <div className='w-full h-full rounded-xl'>
        <video className='h-full w-full object-cover rounded-xl ' autoPlay muted loop src="../../../public/video.mp4"></video>
    </div>
  )
}

export default InlineVideo