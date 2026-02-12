import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Connect: React.FC = () => {
  const socialLinks = [
    {
      label: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      href: 'https://github.com/manishasarkar-hue',
      color: 'hover:text-primary-glow',
      glow: 'hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]'
    },
    {
      label: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      href: 'https://www.linkedin.com/in/manisha-sarkar-8496b6378',
      color: 'hover:text-blue-400',
      glow: 'hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]'
    },
    {
      label: 'Email Me',
      icon: <Mail className="w-5 h-5" />,
      href: 'mailto:sarkarmanisha493@gmail.com',
      color: 'hover:text-cyan-400',
      glow: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Connect With <span className="gradient-text">Me</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Let's discuss how we can build the next impactful digital solution together.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side: Profile Image */}
          <motion.div
            variants={itemVariants}
            className="relative group justify-self-center lg:justify-self-start"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 glass p-3 rounded-[2.5rem] border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary-glow/20 rounded-[2.5rem] blur-2xl -z-10 opacity-50 group-hover:opacity-100 transition-opacity" />
              <img
                src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9a6d8bwpocu8/conv-9ku02t2eir5s/20260212/file-9kula64vasxs.png"
                alt="Manisha Sarkar"
                className="w-full h-full object-cover rounded-[2rem] shadow-inner"
              />
            </div>
            {/* Floating Decoration */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 glass-dark px-6 py-3 rounded-2xl border border-white/10 shadow-xl hidden md:block"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">Available for Hire</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Content & Buttons */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-4xl md:text-6xl font-bold tracking-tighter">
                Manisha <span className="text-primary-glow">Sarkar</span>
              </h3>
              <p className="text-xl md:text-2xl font-medium text-foreground/80 leading-tight">
                Full-Stack Developer | UI/UX Designer | Android App Builder
              </p>
              <p className="text-lg text-foreground/60 leading-relaxed max-w-xl">
                Open to collaborations, internships, and impactful tech projects. I specialize in turning complex requirements into elegant, high-performance solutions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {socialLinks.map((link, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    asChild
                    variant="outline"
                    className={`h-14 px-8 rounded-2xl glass-dark border-white/10 text-lg font-bold transition-all duration-300 ${link.color} ${link.glow} group`}
                  >
                    <a
                      href={link.href}
                      target={link.label !== 'Email Me' ? '_blank' : undefined}
                      rel={link.label !== 'Email Me' ? 'noopener noreferrer' : undefined}
                      className="flex items-center space-x-3"
                    >
                      {link.icon}
                      <span>{link.label}</span>
                      {link.label !== 'Email Me' && (
                        <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ml-1" />
                      )}
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>

            <div className="pt-8 grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="glass-dark p-4 rounded-2xl border-white/5">
                <div className="text-xs text-foreground/40 uppercase tracking-widest mb-1 font-mono">Status</div>
                <div className="font-bold text-primary-glow">Active Learner</div>
              </div>
              <div className="glass-dark p-4 rounded-2xl border-white/5">
                <div className="text-xs text-foreground/40 uppercase tracking-widest mb-1 font-mono">Location</div>
                <div className="font-bold">India (IST)</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Connect;
