import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Layout, Smartphone, Database, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  const titles = ['Full-Stack Developer', 'UI/UX Designer', 'Android App Builder'];
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, -100]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 40;
      const y = (clientY / window.innerHeight - 0.5) * 40;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const springX = useSpring(mousePos.x, { stiffness: 100, damping: 30 });
  const springY = useSpring(mousePos.y, { stiffness: 100, damping: 30 });

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-glow/20 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ y: yParallax }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-glow text-sm font-medium mb-6"
          >
            Welcome to my universe 👩🏻‍💻
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-6">
            Hi, I'm <span className="gradient-text">Manisha Sarkar</span>
          </h1>

          <div className="h-12 mb-8 overflow-hidden">
            <motion.div
              animate={{
                y: [0, -48, -96, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col"
            >
              {titles.concat(titles[0]).map((title, i) => (
                <span key={i} className="text-2xl md:text-3xl text-foreground/60 font-light h-12 flex items-center">
                  {title}
                </span>
              ))}
            </motion.div>
          </div>

          <p className="text-lg text-foreground/60 mb-10 max-w-lg leading-relaxed">
            2nd Year B.Tech CSE Student. Building Android apps to help people in everyday life. 
            Currently diving deep into SEO & Digital Marketing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/80 text-white px-8 py-6 text-lg group">
              View My Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white/10 hover:bg-white/5 px-8 py-6 text-lg backdrop-blur-sm">
              Contact Me
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
          style={{ 
            rotateX: springY, 
            rotateY: springX,
            perspective: 1000
          }}
        >
          <div className="relative w-full aspect-square flex items-center justify-center">
            {/* Background Tech Orb Visual */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-20">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-4/5 h-4/5 rounded-full border border-dashed border-primary/40"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-3/5 h-3/5 rounded-full border border-dotted border-secondary-glow/40"
              />
            </div>

            {/* Central Visual Anchor */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotateZ: [0, 5, -5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 w-64 h-64 flex items-center justify-center"
            >
              {/* Core Orb */}
              <div className="absolute w-full h-full bg-gradient-to-br from-primary/40 to-secondary-glow/20 blur-2xl rounded-full animate-pulse" />
              <div className="relative w-48 h-48 glass rounded-[3rem] flex items-center justify-center border-white/20 shadow-[0_0_50px_rgba(139,92,246,0.3)] backdrop-blur-2xl">
                <Code className="w-20 h-20 text-white" />
              </div>
              
              {/* Orbiting Icons */}
              {[
                { Icon: Smartphone, color: 'text-secondary-glow', pos: 'top-0 left-0', label: 'Android' },
                { Icon: Layout, color: 'text-primary-glow', pos: 'top-0 right-0', label: 'UI/UX' },
                { Icon: Database, color: 'text-blue-400', pos: 'bottom-0 left-0', label: 'Backend' },
                { Icon: Cpu, color: 'text-cyan-400', pos: 'bottom-0 right-0', label: 'Frontend' }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className={`absolute ${item.pos} w-20 h-20 glass rounded-2xl flex flex-col items-center justify-center border-white/10 shadow-xl group`}
                  animate={{
                    y: [0, idx % 2 === 0 ? 15 : -15, 0],
                    x: [0, idx > 1 ? 10 : -10, 0]
                  }}
                  transition={{
                    duration: 4 + idx,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <item.Icon className={`w-8 h-8 ${item.color} mb-1`} />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Floating Info Card */}
            <motion.div
              style={{ y: useTransform(scrollY, [0, 500], [0, 50]) }}
              className="absolute -bottom-10 right-10 glass-dark p-6 rounded-3xl border border-white/5 shadow-2xl max-w-[200px]"
            >
              <h3 className="text-lg font-bold mb-1">Full-Stack Magic</h3>
              <p className="text-[10px] text-foreground/40 leading-tight uppercase tracking-widest font-mono">
                Performance Optimized Engineering
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
