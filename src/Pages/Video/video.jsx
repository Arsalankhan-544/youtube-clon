import React from 'react'
import PlayContainer from '../../Components/play-container/PlayContainer'
import './video.css'
import Recommended from '../../Components/Recommended/Recommended'
import { useParams } from 'react-router-dom'


function video() {

  const {videoId,categoryId} = useParams()

  return (
    <div className='play-container'>
    <PlayContainer videoId={videoId}/>
    <Recommended/>
    </div>
  )
}

export default video
