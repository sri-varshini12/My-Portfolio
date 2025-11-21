import React from 'react';
import { Download, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { portfolioData } from '../mock';

const Hero = () => {
  const { profile, contact } = portfolioData;

  return (
    <section id="home" className="pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Info */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight font-playfair">
                {profile.name}
              </h1>
              <p className="text-xl lg:text-2xl text-[#d02b5f] font-medium mb-6">
                {profile.title}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
                {profile.bio}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button 
                className="bg-[#d02b5f] hover:bg-[#d02b5f]/90 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className="mr-2" size={18} />
                Get In Touch
              </Button>
              <a 
                href="https://drive.google.com/file/d/1FD3RpTGbmjd41nH5eCrvJOMjDy1uT1rs/view"
                target="_blank" 
                rel="noopener noreferrer"
                className="border-2 border-[#d02b5f] text-[#d02b5f] hover:bg-[#d02b5f] hover:text-white px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center"
              >
                <Download className="mr-2" size={18} />
                Download CV
              </a>

            </div>

            {/* Quick Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-[#d02b5f]" />
                <span>{contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-[#d02b5f]" />
                <span>{contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#d02b5f]" />
                <span>{contact.address}</span>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <Card className="p-4 bg-white/50 backdrop-blur-sm border-2 border-[#d02b5f]/20 shadow-2xl">
              <div className="relative">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-80 h-80 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#d02b5f]/20 to-transparent"></div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;