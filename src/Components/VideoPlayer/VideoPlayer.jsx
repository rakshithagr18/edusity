import React, { useRef, useState } from 'react'
import './VideoPlayer.css'
import video from '../../assets/college-video.mp4'

const VideoPlayer = ({playState, setplayState}) => {

    const player = useRef(null);

    const closeplayer = (e)=>{
        if(e.target === player.current){
            setplayState(false);
        }
    }

  return (
    <div className={`video-Player ${playState?'':'hide'}`} ref={player} onClick={closeplayer}>
      <video src={video} autoplay muted controls></video>
    </div>
  )
}

export default VideoPlayer
