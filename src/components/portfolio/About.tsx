import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Rocket, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  const timeline = [
    {
      year: '2024 - Present',
      title: '2nd Year B.Tech CSE',
      description: 'Diving deep into Computer Science fundamentals and mastering modern development frameworks.',
      icon: GraduationCap,
      color: 'bg-blue-500',
    },
    {
      year: '2023',
      title: 'Full-Stack Journey Began',
      description: 'Started building web applications using React, Node.js, and modern UI libraries.',
      icon: Rocket,
      color: 'bg-purple-500',
    },
    {
      year: '2023',
      title: 'Android App Development',
      description: 'Self-taught Android developer focused on creating utility apps that solve real-world problems.',
      icon: Sparkles,
      color: 'bg-cyan-500',
    },
    {
      year: '2022',
      title: 'Learning UI/UX Design',
      description: 'Explored the principles of user-centered design and started crafting intuitive interfaces.',
      icon: Briefcase,
      color: 'bg-pink-500',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            My <span className="gradient-text">Story</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-foreground/60 max-w-2xl mx-auto"
          >
            A passionate developer and designer on a mission to build impactful digital solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold">Driven by <span className="text-primary-glow">Innovation</span></h3>
            <p className="text-foreground/60 text-lg leading-relaxed">
              As a Computer Science student and a self-taught developer, I bridge the gap between academic theory and real-world application. I believe in creating technology that isn't just functional, but also beautiful and intuitive.
            </p>
            <p className="text-foreground/60 text-lg leading-relaxed">
              Whether it's an Android app that simplifies daily tasks or a complex web platform, my focus is always on the end-user.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <img 
              src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_c7dd7852-2f46-452d-9997-29d4c0f474f3.jpg" 
              alt="Developer Workspace" 
              className="w-full h-auto object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </motion.div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border/50 hidden md:block" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1 w-full md:w-1/2" />
                
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full glass border border-white/20 my-4 md:my-0">
                  <item.icon className="w-6 h-6 text-primary-glow" />
                </div>

                <div className="flex-1 w-full md:w-1/2 p-4 md:p-8">
                  <div className={`glass-dark p-6 rounded-3xl border border-white/10 hover:border-primary/50 transition-colors shadow-xl ${
                    index % 2 === 0 ? 'text-left' : 'md:text-right'
                  }`}>
                    <span className="text-primary-glow font-mono text-sm mb-2 inline-block">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-foreground/60 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
