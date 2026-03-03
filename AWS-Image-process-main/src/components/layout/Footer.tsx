import React from 'react';
import { Github, Cloud, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Cloud className="h-5 w-5 text-teal-600 mr-2" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              S3 Image Gallery
            </span>
          </div>
          
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
            <span>Built with</span>
            <Heart className="h-3 w-3 text-red-500 mx-1" />
            <span>using React & TailwindCSS</span>
          </div>
          
          <div className="mt-4 md:mt-0">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 transition-colors"
            >
              <Github className="h-4 w-4 mr-1" />
              <span>View Source</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;