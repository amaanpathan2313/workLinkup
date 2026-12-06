import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './BeforeAfter.css'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'gkl3exsq'
const getCloudinaryVideo = (publicId, version = '') =>
  `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${version ? `v${version}/` : ''}${publicId}.mp4`
const getCloudinaryPoster = (publicId, version = '') =>
  `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,q_auto:eco,f_auto,w_480,c_limit/${version ? `v${version}/` : ''}${publicId}.jpg`

const makeBox = (id, clientTag, clientName, type, title, desc, publicId, version) => ({
  id,
  clientTag,
  clientName,
  type,
  title,
  desc,
  videoUrl: getCloudinaryVideo(publicId, version),
  posterUrl: getCloudinaryPoster(publicId, version),
})

const videoBoxes = [
  makeBox('client1-before', 'Client 1', 'Resorts & Villas', 'BEFORE', 'Client 1 — Before ReelX', 'Unoptimized footage & low engagement', 'before_after_1.1', '1792927775'),
  makeBox('client1-after', 'Client 1', 'Resorts & Villas', 'AFTER', 'Client 1 — After ReelX', 'High-converting viral strategy (+450% Revenue)', 'before_after_1.2', '1792927771'),
  makeBox('client2-before', 'Client 2', 'Real Estate Empire', 'BEFORE', 'Client 2 — Before ReelX', 'Static images & low video reach', 'before_after_2.1', '1792927775'),
  makeBox('client2-after', 'Client 2', 'Real Estate Empire', 'AFTER', 'Client 2 — After ReelX', 'Cinematic property walkthroughs (12x Leads)', 'before_after_2.2', '1792927772'),
  makeBox('client3-before', 'Client 3', 'Health Care & Wellness', 'BEFORE', 'Client 3 — Before ReelX', 'High ad cost & poor conversion', 'before_after_3.1', '1792927765'),
  makeBox('client3-after', 'Client 3', 'Health Care & Wellness', 'AFTER', 'Client 3 — After ReelX', 'Problem-solving hook ads (18x ROI)', 'before_after_3.2', '1793518145'),
]

const BeforeAfter = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [posterRef, posterInView] = useInView({ triggerOnce: true, rootMargin: '600px 0px' })

  const setRefs = (node) => {
    ref(node)
    posterRef(node)
  }

  const handleVideoPlay = (e) => {
    const currentVideo = e.target
    document.querySelectorAll('video').forEach((v) => {
      if (v !== currentVideo && !v.paused) {
        v.pause()
      }
    })
  }

  return (
    <section className="before-after section" id="before-after" ref={setRefs}>
      <div className="before-after__orb before-after__orb--1" />
      <div className="before-after__orb before-after__orb--2" />

      <div className="container">
        {/* Section Header */}
        <motion.div
          className="before-after__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="before-after__badge">
            <span className="before-after__badge-icon">⚡</span>
            <span>CLIENT SUCCESS STORIES</span>
          </div>
          <h2 className="before-after__title">
            Before & After <span className="gradient-text">Results Showcase</span>
          </h2>
          {/* <p className="before-after__subtitle">
            Explore before and after results across different clients
          </p> */}
        </motion.div>

        {/* Grid Container for Video Boxes */}
        <motion.div
          className="before-after__container-card"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Top Control Bar */}
          <div className="before-after__top-bar">
            <div className="before-after__top-info">
              <span className="before-after__live-dot" />
              <span className="before-after__top-title">Explore before and after results across different clients</span>
            </div>
          </div>

          <div className="before-after__grid">
            {videoBoxes.map((box, index) => (
              <div key={box.id} className="before-after__box">
                {/* Video Player */}
                <div className="before-after__video-wrapper">
                  <div className="before-after__top-badge" style={{ background: box.type === 'BEFORE' ? '#ef4444' : '#10b981' }}>
                    {box.type}
                  </div>
                  <video
                    src={box.videoUrl}
                    poster={posterInView ? box.posterUrl : undefined}
                    controls
                    controlsList="nodownload noplaybackrate"
                    disablePictureInPicture
                    className="before-after__video"
                    preload="none"
                    playsInline
                    onPlay={handleVideoPlay}
                  />
                </div>

                {/* Box Content */}
                <div className="before-after__info">
                  <h4 className="before-after__box-title">{box.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BeforeAfter
