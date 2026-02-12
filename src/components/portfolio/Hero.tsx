import React from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Layout, Smartphone } from 'lucide-react';

const Hero: React.FC = () => {
  const titles = ['Full-Stack Developer', 'UI/UX Designer', 'Android App Builder'];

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
        >
          {/* 3D Elements Placeholder / Floating Cards */}
          <div className="relative w-full aspect-square perspective-1000">
            <motion.div
              animate={{
                rotateY: [0, 10, -10, 0],
                rotateX: [0, -10, 10, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
              className="w-full h-full preserve-3d"
            >
              {/* Central Card */}
              <div className="absolute inset-0 m-auto w-3/4 h-3/4 glass rounded-3xl p-8 flex flex-col justify-end shadow-2xl border-white/20">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary-glow mb-4 flex items-center justify-center">
                  <Code className="text-white w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Full-Stack Magic</h3>
                <p className="text-sm text-foreground/60">Creating seamless digital experiences with modern technology.</p>
              </div>

              {/* Floating Small Cards */}
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-32 h-32 glass rounded-2xl p-4 flex flex-col items-center justify-center shadow-xl border-white/10"
              >
                <Smartphone className="text-secondary-glow w-8 h-8 mb-2" />
                <span className="text-xs font-bold uppercase tracking-widest text-secondary-glow">Android</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -25, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 -left-10 w-40 h-40 glass rounded-2xl p-6 flex flex-col items-center justify-center shadow-xl border-white/10"
              >
                <Layout className="text-primary-glow w-10 h-10 mb-2" />
                <span className="text-xs font-bold uppercase tracking-widest text-primary-glow">UI/UX</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
