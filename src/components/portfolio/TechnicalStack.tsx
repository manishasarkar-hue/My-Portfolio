import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Smartphone, PenTool, TrendingUp, Cpu } from 'lucide-react';

interface SkillBarProps {
  label: string;
  value: number;
  delay?: number;
}

const SkillBar: React.FC<SkillBarProps> = ({ label, value, delay = 0 }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-sm font-medium">
      <span className="text-foreground/80">{label}</span>
      <span className="text-primary-glow font-mono">{value}%</span>
    </div>
    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut', delay }}
        className="h-full bg-gradient-to-r from-primary to-secondary-glow shadow-[0_0_10px_rgba(139,92,246,0.5)]"
      />
    </div>
  </div>
);

const CircularMeter: React.FC<{ label: string; value: number; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="flex flex-col items-center space-y-4 p-6 glass-dark rounded-3xl border-white/5 group">
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          className="text-white/5"
        />
        <motion.circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={251.2}
          initial={{ strokeDashoffset: 251.2 }}
          whileInView={{ strokeDashoffset: 251.2 - (251.2 * value) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="text-primary"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-primary-glow group-hover:scale-110 transition-transform">
        {icon}
      </div>
    </div>
    <div className="text-center">
      <div className="text-lg font-bold">{value}%</div>
      <div className="text-xs text-foreground/40 uppercase tracking-widest">{label}</div>
    </div>
  </div>
);

const TechnicalStack: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/40">
      {/* Background Grid Decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Technical Power & <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            A high-performance architecture driven by modern engineering standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side: Traditional Skill Bars */}
          <div className="space-y-10 glass p-10 rounded-[2.5rem] border-white/5">
            <div className="space-y-8">
              <div className="flex items-center space-x-3 text-primary-glow mb-2">
                <Layers className="w-5 h-5" />
                <h3 className="text-xl font-bold">Development Power</h3>
              </div>
              <SkillBar label="Frontend: React / Next.js / Tailwind" value={95} delay={0.1} />
              <SkillBar label="Backend: Node.js / APIs / Databases" value={90} delay={0.2} />
              <SkillBar label="Mobile: Android (Kotlin / Java)" value={85} delay={0.3} />
            </div>

            <div className="space-y-8 pt-6 border-t border-white/5">
              <div className="flex items-center space-x-3 text-secondary-glow mb-2">
                <PenTool className="w-5 h-5" />
                <h3 className="text-xl font-bold">Optimization & Design</h3>
              </div>
              <SkillBar label="UI/UX, Wireframing, Prototyping" value={88} delay={0.4} />
              <SkillBar label="SEO, Performance, Lighthouse" value={82} delay={0.5} />
            </div>
          </div>

          {/* Right Side: Circular Meters Dashboard */}
          <div className="grid grid-cols-2 gap-6">
            <CircularMeter label="Performance" value={98} icon={<Cpu className="w-8 h-8" />} />
            <CircularMeter label="SEO Score" value={92} icon={<TrendingUp className="w-8 h-8" />} />
            <CircularMeter label="UX Index" value={95} icon={<PenTool className="w-8 h-8" />} />
            <CircularMeter label="Backend Stability" value={90} icon={<Server className="w-8 h-8" />} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="col-span-2 glass-dark p-8 rounded-3xl border-white/5 flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-foreground/40 font-mono">Current Focus</div>
                  <div className="text-lg font-bold">Scalable Android Ecosystems</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold gradient-text">2026</div>
                <div className="text-xs text-foreground/40 uppercase tracking-widest">Tech Horizon</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalStack;
