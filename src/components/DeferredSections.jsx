import React, { Suspense, lazy } from 'react'
import { MotionGlobalConfig } from 'framer-motion'

// Skip Framer Motion animations on mobile (<768px) for instant rendering
if (typeof window !== 'undefined' && window.innerWidth < 768) {
  MotionGlobalConfig.skipAnimations = true
}

const BeforeAfter = lazy(() => import('./BeforeAfter/BeforeAfter'))
const PhotoResults = lazy(() => import('./PhotoResults/PhotoResults'))
const Testimonials = lazy(() => import('./Testimonials/Testimonials'))
const Portfolio = lazy(() => import('./Portfolio/Portfolio'))
const Services = lazy(() => import('./Services/Services'))
const HowWeWork = lazy(() => import('./HowWeWork/HowWeWork'))
const Brands = lazy(() => import('./Brands/Brands'))
const About = lazy(() => import('./About/About'))
const CtaBanner = lazy(() => import('./CtaBanner/CtaBanner'))

const DeferredSections = () => (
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
)

export default DeferredSections
