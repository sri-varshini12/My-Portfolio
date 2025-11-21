import React from 'react';
import { Heart, Code, Coffee } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-6">
          {/* Name/Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Sri Varshini Iyyappan</h3>
            <p className="text-gray-400">Data Analyst | Data Scientist</p>
          </div>

          {/* Divider */}
          <div className="w-24 h-0.5 bg-[#d02b5f] mx-auto"></div>

          {/* Made with love */}
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <span>Made with</span>
            <Heart className="text-[#d02b5f]" size={16} fill="currentColor" />
            <span>and</span>
            <Code className="text-[#d02b5f]" size={16} />
            <span>powered by</span>
            <Coffee className="text-[#d02b5f]" size={16} />
          </div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            <p>&copy; {currentYear} Sri Varshini Iyyappan. All rights reserved.</p>
            <p className="mt-2">Crafted with modern web technologies</p>
          </div>


        </div>
      </div>
    </footer>
  );
};

export default Footer;