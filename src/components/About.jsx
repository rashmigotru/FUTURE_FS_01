import { motion } from 'framer-motion';
import { User, Code, BookOpen, Rocket } from 'lucide-react';
import { personalData } from '../data';

const About = () => {
  const highlights = [
    { icon: Code, title: "Web Developer", desc: "Passionate about building modern UIs" },
    { icon: User, title: "Student", desc: "2nd Year B.Tech CSE Student" },
    { icon: BookOpen, title: "Learner", desc: "Always exploring new technologies" },
    { icon: Rocket, title: "Problem Solver", desc: "Skilled in Java, C, and JavaScript" },
  ];

  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">About Me</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            {personalData.about.map((paragraph, index) => (
              <p key={index} className="text-lg text-slate-400 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
