import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Users, BarChart3 } from 'lucide-react';

const ImpactValue: React.FC = () => {
  const cards = [
    {
      title: 'Problem-Solving Mindset',
      description: 'I design and develop solutions that solve real-world problems with clarity and efficiency.',
      icon: Zap,
      glow: 'shadow-[0_0_30px_rgba(139,92,246,0.3)]',
      border: 'hover:border-primary/50'
    },
    {
      title: 'User-First Engineering',
      description: 'Every product is crafted with performance, accessibility, and user experience in mind.',
      icon: Users,
      glow: 'shadow-[0_0_30px_rgba(6,182,212,0.3)]',
      border: 'hover:border-secondary-glow/50'
    },
    {
      title: 'Scalable Development',
      description: 'I build systems that scale — from clean UI to robust backend architecture.',
      icon: BarChart3,
      glow: 'shadow-[0_0_30px_rgba(244,63,94,0.3)]',
      border: 'hover:border-red-500/50'
    }
  ];

  return (
    <section id="impact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            What I Build & <span className="gradient-text">Why It Matters</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Engineering products with a focus on impact, scalability, and exceptional user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`glass-dark p-8 rounded-[2rem] border border-white/5 transition-all duration-300 ${card.glow} ${card.border} group`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <card.icon className="w-7 h-7 text-primary-glow" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactValue;
