import { motion } from 'framer-motion';
import { Terminal, Cpu, Layout, Globe, Github as GithubIcon, Lightbulb } from 'lucide-react';
import { skills } from '../data';

const Skills = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Terminal className="w-6 h-6 text-primary-500" />
              <h3 className="text-2xl font-bold text-white">Technical Skills</h3>
            </div>
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4"
            >
              {skills.technical.map((skill, i) => {
                const Icon = skill === 'Java' ? Cpu : 
                             skill === 'C' ? Terminal :
                             skill === 'HTML' ? Layout :
                             skill === 'CSS' ? Globe :
                             skill === 'JavaScript' ? Layout :
                             skill === 'GitHub' ? GithubIcon : Terminal;
                return (
                  <motion.div
                    key={i}
                    variants={item}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(14, 165, 233, 0.1)' }}
                    className="glass-card p-6 rounded-xl flex flex-col items-center justify-center text-center group gap-3"
                  >
                    <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-500 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-slate-200 font-bold group-hover:text-primary-400 transition-colors">
                      {skill}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Soft Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Lightbulb className="w-6 h-6 text-primary-500" />
              <h3 className="text-2xl font-bold text-white">Soft Skills</h3>
            </div>
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {skills.soft.map((skill, i) => (
                <motion.div
                  key={i}
                  variants={item}
                  className="glass-card p-4 rounded-xl flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <div className="text-slate-300 font-medium">
                    {skill}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
