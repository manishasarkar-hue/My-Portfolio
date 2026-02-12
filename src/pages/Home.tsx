import React, { useEffect, useState } from 'react';
import Navbar from '@/components/portfolio/Navbar';
import Hero from '@/components/portfolio/Hero';
import ImpactValue from '@/components/portfolio/ImpactValue';
import CoreExpertise from '@/components/portfolio/CoreExpertise';
import TechnicalStack from '@/components/portfolio/TechnicalStack';
import Projects from '@/components/portfolio/Projects';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';
import { motion } from 'motion/react';

const Home: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full overflow-hidden selection:bg-primary selection:text-white bg-background">
      {/* Custom Cursor Glow */}
      <motion.div
        className="fixed top-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0 hidden md:block"
        animate={{
          x: mousePos.x - 300,
          y: mousePos.y - 300,
        }}
        transition={{ type: 'spring', damping: 40, stiffness: 150, mass: 0.5 }}
      />

      <Navbar />
      <div className="relative z-10">
        <Hero />
        <ImpactValue />
        <CoreExpertise />
        <TechnicalStack />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
