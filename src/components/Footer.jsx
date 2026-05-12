import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalData } from '../data';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-800 bg-[#020617]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="text-2xl font-bold text-white mb-2">
              Rashmi<span className="text-primary-500">.</span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Rashmi Gotru. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary-500 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary-500 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={`mailto:${personalData.email}`} className="text-slate-400 hover:text-primary-500 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <div className="flex items-center gap-2 text-slate-500 text-sm">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Vijayawada
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
