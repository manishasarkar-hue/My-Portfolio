import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Send, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Get In <span className="gradient-text">Touch</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-foreground/60"
          >
            Have a project in mind? Let's build something amazing together.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-dark p-8 rounded-3xl border-white/5"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground/80">Email Me</h4>
                  <p className="text-sm text-foreground/40">manisha.sarkar@example.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-secondary-glow/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-secondary-glow" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground/80">Location</h4>
                  <p className="text-sm text-foreground/40">West Bengal, India</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-glow/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary-glow" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground/80">Call Me</h4>
                  <p className="text-sm text-foreground/40">+91 1234567890</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-primary/20 to-transparent border border-white/5"
            >
              <h4 className="text-xl font-bold mb-4">Let's Connect</h4>
              <p className="text-sm text-foreground/60 mb-6">Currently open for freelance projects and internships.</p>
              <div className="flex space-x-4">
                 {/* Social links */}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass p-10 rounded-[2.5rem] border-white/10"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Full Name</label>
                  <Input placeholder="John Doe" className="bg-white/5 border-white/10 rounded-xl h-12 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Subject</label>
                <Input placeholder="Project Inquiry" className="bg-white/5 border-white/10 rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Message</label>
                <Textarea placeholder="Tell me about your project..." className="bg-white/5 border-white/10 rounded-2xl min-h-[150px]" />
              </div>
              <Button className="w-full md:w-auto px-8 py-6 rounded-xl bg-primary hover:bg-primary/80 text-white font-bold text-lg group">
                Send Message
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
