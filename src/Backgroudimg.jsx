import React from 'react'
import './Backgroundimg.css'
import video from './assets/Ladakh ｜ 4K Cinematic Travel Video ｜ Anamorphic.mp4'

const Backgroudimg = () => {
  return (
    <div>
        <div >
            <video src={video} controls autoPlay muted loop className='back-img'></video>
        </div>
        
  
    </div>
  )
}

export default Backgroudimg;
