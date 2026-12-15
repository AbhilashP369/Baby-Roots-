import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Admissions } from './components/Admissions';
import { Approach } from './components/Approach';
import { Branches } from './components/Branches';
import { Curriculum } from './components/Curriculum';
import { DayTimeline } from './components/DayTimeline';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PhotoGallery } from './components/PhotoGallery';
import { Reviews } from './components/Reviews';
import { WaveDivider } from './components/WaveDivider';
import { showGallery } from './config/gallery';
import { showReviews } from './config/reviews';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-cream focus:px-4 focus:py-2.5 focus:font-semibold focus:text-ink focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Approach />
        <WaveDivider topColor="#FBF8F3" bottomColor="#EEF7F2" />
        <Curriculum />
        <DayTimeline />
        <WaveDivider topColor="#EEF7F2" bottomColor="#FBF8F3" flip />
        {showGallery && <PhotoGallery />}
        <Branches />
        {showReviews && <Reviews />}
        <Admissions />
      </main>

      <Footer />
    </MotionConfig>
  );
}
