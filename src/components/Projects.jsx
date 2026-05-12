import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';
import { projects } from '../data';

const Projects = () => {
  return (
    <section id="projects" className="section-container bg-slate-900/40 rounded-[3rem]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card flex flex-col h-full group rounded-3xl overflow-hidden"
            >
              {/* Project Image Placeholder / Header */}
              <div className="h-48 bg-gradient-to-br from-primary-600 to-purple-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Folder className="w-16 h-16 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <a href={project.github} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.live} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-8 flex-grow">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-primary-900/30 text-primary-400 text-xs font-bold rounded-full border border-primary-500/20">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-bold text-white">Key Features:</p>
                  <ul className="text-sm text-slate-400 space-y-1">
                    {project.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-primary-500 rounded-full"></div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
