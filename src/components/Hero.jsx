import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react';
import { personalData } from '../data';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary-400 font-semibold tracking-wide uppercase mb-4">Welcome to my portfolio</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Hi, I'm <span className="text-primary-500">{personalData.name}</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 font-medium">
              {personalData.role}
            </p>
            <p className="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
              {personalData.intro}
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="projects" smooth={true} offset={-100} duration={500}>
                <button className="btn-primary flex items-center gap-2">
                  View Projects <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link to="contact" smooth={true} offset={-100} duration={500}>
                <button className="btn-secondary">Contact Me</button>
              </Link>
              <button className="flex items-center gap-2 text-slate-300 hover:text-primary-400 transition-colors font-medium ml-2">
                <Download className="w-5 h-5" /> Download Resume
              </button>
            </div>

            <div className="flex gap-6">
              {[
                { icon: Github, href: personalData.github },
                { icon: Linkedin, href: personalData.linkedin },
                { icon: Mail, href: `mailto:${personalData.email}` },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center text-slate-300 hover:text-primary-400 transition-colors"
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] mx-auto">
              <div className="absolute inset-0 bg-primary-600 rounded-3xl rotate-6 opacity-20"></div>
              <div className="absolute inset-0 bg-slate-800 rounded-3xl -rotate-6"></div>
              <img
                src="/image.png"
                alt={personalData.name}
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-slate-800"
              />
              {/* Stats Card Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-6 -right-6 z-20 glass p-4 rounded-2xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Available for</p>
                    <p className="text-sm font-bold text-white">Internships</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
