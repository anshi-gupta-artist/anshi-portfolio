import { useEffect, useRef } from 'react'

let activeVideo = null

export function useSingleVideoPlayback() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const handlePlay = () => {
      if (activeVideo && activeVideo !== video) activeVideo.pause()
      activeVideo = video
    }
    const handlePause = () => {
      if (activeVideo === video) activeVideo = null
    }

    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)

    return () => {
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
      if (activeVideo === video) {
        video.pause()
        activeVideo = null
      }
    }
  }, [])

  return videoRef
}
