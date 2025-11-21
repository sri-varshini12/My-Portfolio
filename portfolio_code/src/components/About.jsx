import React from 'react';
import { Card, CardContent } from './ui/card';
import { CheckCircle } from 'lucide-react';
import { portfolioData } from '../mock';

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Card className="p-8 bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-xl">
              <CardContent className="p-0">
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {about.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {about.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="text-[#d02b5f] flex-shrink-0" size={20} />
                      <span className="text-gray-700 font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-gradient-to-r from-[#d02b5f] to-[#d02b5f]/80 text-white shadow-xl">
              <div className="text-center">
                <div className="text-lg font-bold mb-2">Hands-on Learner</div>
                <div className="text-sm uppercase tracking-wide">Actively Building Skills</div>
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-r from-[#f5e1da] to-white border border-[#d02b5f]/20 shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#d02b5f] mb-2">15+</div>
                <div className="text-sm uppercase tracking-wide text-gray-700">Certificates Earned</div>
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-r from-[#d02b5f]/10 to-[#f5e1da]/50 border border-[#d02b5f]/20 shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#d02b5f] mb-2">Working</div>
                <div className="text-sm uppercase tracking-wide text-gray-700">On Projects</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;