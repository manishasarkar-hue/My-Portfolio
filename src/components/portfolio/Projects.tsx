import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'HealthTrack Pro',
    category: 'Android App',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_3ff98a95-2423-462e-b2b9-f610aa2476c5.jpg',
    description: 'A comprehensive health monitoring app built with Kotlin and Jetpack Compose.',
    tags: ['Kotlin', 'Firebase', 'Clean Architecture'],
    link: '#',
    type: 'android',
  },
  {
    title: 'E-Shop Dashboard',
    category: 'Web App',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_40bc4ed8-857c-46aa-a4f2-6e1381234cc3.jpg',
    description: 'Modern admin dashboard for e-commerce platforms with real-time analytics.',
    tags: ['React', 'Tailwind', 'Recharts'],
    link: '#',
    type: 'web',
  },
  {
    title: 'EcoFriendly Finder',
    category: 'Android App',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_c37e095b-8107-40b6-9cff-973bd766ed7a.jpg',
    description: 'Locate local sustainable shops and recycling centers with ease.',
    tags: ['Kotlin', 'Google Maps API', 'Room DB'],
    link: '#',
    type: 'android',
  },
  {
    title: 'DesignSystem UI',
    category: 'UI/UX Design',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_8af9de4b-5644-4a78-9330-b33ddff3b5aa.jpg',
    description: 'A scalable design system for enterprise applications with high focus on accessibility.',
    tags: ['Figma', 'Atomic Design', 'Prototyping'],
    link: '#',
    type: 'uiux',
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Featured <span className="gradient-text">Creations</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-foreground/60"
            >
              A selection of my best work across web development, Android apps, and UI/UX design.
            </motion.p>
          </div>
          <div className="flex gap-4">
             {/* Filter buttons could go here */}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative glass-dark rounded-3xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-primary/20 text-primary-glow backdrop-blur-md border-none">
                    {project.category === 'Android App' ? <Smartphone className="w-3 h-3 mr-1" /> : <Globe className="w-3 h-3 mr-1" />}
                    {project.category}
                  </Badge>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-foreground/60 mb-6 line-clamp-2">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono text-foreground/40 px-2 py-1 rounded-md bg-white/5">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-6">
                  <a href={project.link} className="flex items-center text-sm font-bold text-foreground/80 hover:text-primary transition-colors">
                    <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                  </a>
                  <a href="#" className="flex items-center text-sm font-bold text-foreground/80 hover:text-primary transition-colors">
                    <Github className="w-4 h-4 mr-2" /> Source
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
