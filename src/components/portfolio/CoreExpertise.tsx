import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Smartphone, Database, Cpu, Search } from 'lucide-react';

const CoreExpertise: React.FC = () => {
  const expertise = [
    {
      title: 'Full-Stack Web Development',
      description: 'Architecting responsive, high-performance web applications using modern React ecosystems.',
      icon: Database
    },
    {
      title: 'Android App Development',
      description: 'Building native and cross-platform mobile solutions with a focus on utility and performance.',
      icon: Smartphone
    },
    {
      title: 'UI/UX Design Systems',
      description: 'Creating scalable design languages and intuitive user journeys with Atomic Design principles.',
      icon: Layout
    },
    {
      title: 'Performance Optimization',
      description: 'Ensuring ultra-fast load times and smooth interactions through rigorous technical auditing.',
      icon: Cpu
    },
    {
      title: 'SEO-Friendly Web Architecture',
      description: 'Implementing semantic structures and metadata strategies for maximum digital visibility.',
      icon: Search
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16"
        >
          Core <span className="gradient-text">Expertise</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10">
                <item.icon className="w-10 h-10 text-primary-glow mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreExpertise;
