import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Linkedin, Github, Code, Terminal } from 'lucide-react';
import { portfolioData } from '../mock';

const Platforms = () => {
  const { platforms } = portfolioData;

  const getIcon = (iconName) => {
    const iconMap = {
      linkedin: Linkedin,
      github: Github,
      code: Code,
      terminal: Terminal
    };
    const IconComponent = iconMap[iconName] || ExternalLink;
    return <IconComponent size={24} />;
  };

  return (
    <section id="platforms" className="py-20 px-4 bg-white/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Platforms</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Connect with me on various platforms</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, index) => (
            <Card key={index} className="group bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.05] hover:bg-[#d02b5f]/5">
              <CardContent className="p-8 text-center">
                <div className="mb-6 p-4 bg-[#d02b5f]/10 rounded-full w-fit mx-auto group-hover:bg-[#d02b5f]/20 transition-colors duration-300">
                  <div className="text-[#d02b5f]">
                    {getIcon(platform.icon)}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{platform.name}</h3>
                
                <Button 
                  asChild
                  className="w-full bg-[#d02b5f] hover:bg-[#d02b5f]/90 text-white rounded-full transition-all duration-300"
                >
                  <a 
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    Visit Profile
                    <ExternalLink size={16} />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;