import React, { Suspense, lazy, useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Stats from './components/Stats/Stats'

// Lazy-load below-the-fold sections and desktop particle canvas to slash initial bundle & load time
const ParticleBackground = lazy(() => import('./components/ParticleBackground/ParticleBackground'))
const BeforeAfter = lazy(() => import('./components/BeforeAfter/BeforeAfter'))
const PhotoResults = lazy(() => import('./components/PhotoResults/PhotoResults'))
const Testimonials = lazy(() => import('./components/Testimonials/Testimonials'))
const Portfolio = lazy(() => import('./components/Portfolio/Portfolio'))
const Services = lazy(() => import('./components/Services/Services'))
const HowWeWork = lazy(() => import('./components/HowWeWork/HowWeWork'))
const Brands = lazy(() => import('./components/Brands/Brands'))
const About = lazy(() => import('./components/About/About'))
const CtaBanner = lazy(() => import('./components/CtaBanner/CtaBanner'))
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
          <BeforeAfter />
          <PhotoResults />
          <Testimonials />
          <Portfolio />
          <Services />
          <HowWeWork />
          <Brands />
          <About />
          <CtaBanner />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}

export default App
