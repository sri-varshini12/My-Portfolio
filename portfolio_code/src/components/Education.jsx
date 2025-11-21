import React from 'react';
import { Card, CardContent } from './ui/card';
import { GraduationCap, Calendar } from 'lucide-react';
import { portfolioData } from '../mock';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 px-4 bg-white/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="p-8 bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4 mb-4 md:mb-0">
                    <div className="p-3 bg-[#d02b5f]/10 rounded-lg">
                      <GraduationCap className="text-[#d02b5f]" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                      <p className="text-[#d02b5f] font-semibold mb-1">{edu.institution}</p>
                      <p className="text-gray-600 font-medium">{edu.grade}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 bg-[#f5e1da]/50 px-4 py-2 rounded-full">
                    <Calendar size={16} className="text-[#d02b5f]" />
                    <span className="font-medium">{edu.year}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;