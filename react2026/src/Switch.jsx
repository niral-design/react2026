import React from 'react'
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react';
import { PlayIcon } from '@hugeicons/core-free-icons';
import { PauseIcon } from '@hugeicons/core-free-icons';


export default function Switch() {

    const [isPlaying, setIsPlaying] = useState(false)


  return (
    <div className='switch-container'>
        <button onClick={()=>setIsPlaying(!isPlaying)} className='switch-button'>
          <HugeiconsIcon icon={isPlaying ? PauseIcon : PlayIcon} size={20} strokeWidth={1.5}/>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
    </div>
  )
}
