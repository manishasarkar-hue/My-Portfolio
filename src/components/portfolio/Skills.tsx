import React from 'react';
import { motion } from 'motion/react';
import { Progress } from '@/components/ui/progress';

const skills = [
  { name: 'Full-Stack Development', level: 90, icon: '🌐' },
  { name: 'UI/UX Design', level: 85, icon: '🎨' },
  { name: 'Android Development', level: 80, icon: '📱' },
  { name: 'Modern Web Tech (React/Vite)', level: 95, icon: '⚡' },
  { name: 'SEO & Digital Marketing', level: 60, icon: '📈' },
  { name: 'Problem Solving', level: 88, icon: '🧠' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-8"
            >
              Technical <span className="gradient-text">Prowess</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-foreground/60 mb-10 text-lg leading-relaxed"
            >
              I specialize in building high-performance applications with a focus on user experience and clean code. My toolkit is constantly evolving to stay at the forefront of technology.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['React', 'Next.js', 'Node.js', 'Kotlin', 'Firebase', 'Tailwind CSS', 'Figma', 'TypeScript'].map((tech) => (
                <div key={tech} className="flex items-center space-x-3 glass px-4 py-2 rounded-xl border-white/5">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="font-medium text-foreground/80">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{skill.icon}</span>
                    <span className="font-bold text-lg">{skill.name}</span>
                  </div>
                  <span className="text-primary-glow font-mono">{skill.level}%</span>
                </div>
                <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary-glow shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
