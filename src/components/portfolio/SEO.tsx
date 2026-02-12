import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Target, Search, BarChart } from 'lucide-react';

const SEOSection: React.FC = () => {
  const learningItems = [
    { title: 'On-Page SEO', progress: 75, icon: Target },
    { title: 'Keyword Research', progress: 85, icon: Search },
    { title: 'Digital Marketing', progress: 65, icon: TrendingUp },
    { title: 'Analytics', progress: 60, icon: BarChart },
  ];

  return (
    <section className="py-24 bg-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Expanding <span className="gradient-text">Horizons</span></h2>
            <p className="text-foreground/60 mb-8 text-lg leading-relaxed">
              Currently expanding my expertise into the world of SEO and Digital Marketing. Understanding how to not just build great products, but also make them discoverable and successful in the digital landscape.
            </p>
            <div className="space-y-6">
              {learningItems.map((item, index) => (
                <div key={item.title}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5 text-primary" />
                      <span className="font-bold">{item.title}</span>
                    </div>
                    <span className="text-sm text-foreground/40 italic">Learning Progress</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-[3rem] border-white/10 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
             <div className="relative z-10 text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <TrendingUp className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">SEO Mastery</h3>
                <p className="text-foreground/60 mb-8">Bridging the gap between technical excellence and market reach.</p>
                <div className="grid grid-cols-2 gap-4">
                   <div className="glass-dark p-4 rounded-2xl border-white/5">
                      <span className="block text-2xl font-bold text-primary">85%</span>
                      <span className="text-xs uppercase tracking-tighter text-foreground/40">Knowledge</span>
                   </div>
                   <div className="glass-dark p-4 rounded-2xl border-white/5">
                      <span className="block text-2xl font-bold text-secondary-glow">Current</span>
                      <span className="text-xs uppercase tracking-tighter text-foreground/40">Focus</span>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SEOSection;
