import React, { Suspense, lazy, useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Stats from './components/Stats/Stats'

// Lazy-load desktop particle canvas, below-the-fold sections (and framer-motion), and footer
const ParticleBackground = lazy(() => import('./components/ParticleBackground/ParticleBackground'))
const DeferredSections = lazy(() => import('./components/DeferredSections'))
const Footer = lazy(() => import('./components/Footer/Footer'))

const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768

function App() {
  // Automatically pause any currently playing video when another video starts playing
  useEffect(() => {
    const handleVideoPlay = (e) => {
      const playingVideo = e.target
      if (playingVideo && playingVideo.tagName === 'VIDEO') {
        const allVideos = document.querySelectorAll('video')
        allVideos.forEach((video) => {
          if (video !== playingVideo && !video.paused) {
            video.pause()
          }
        })
      }
    }

    document.addEventListener('play', handleVideoPlay, true)
    return () => {
      document.removeEventListener('play', handleVideoPlay, true)
    }
  }, [])

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      {isDesktop && (
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
      )}
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Suspense fallback={null}>
          <DeferredSections />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}

export default App
