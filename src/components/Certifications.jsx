import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { certifications } from '../data';

const Certifications = () => {
  return (
    <section id="certifications" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Certifications</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl flex items-start gap-4 border-l-4 border-l-primary-600"
            >
              <div className="p-3 bg-primary-900/30 rounded-xl">
                <Award className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                <p className="text-slate-400 text-sm flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-green-500" />
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
