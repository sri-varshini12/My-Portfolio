import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Certificates = () => {
  const { certificates } = portfolioData;

  const certificateCategories = [
    { key: 'technical', label: 'Technical', count: certificates.technical.length },
    { key: 'infosys', label: 'Infosys', count: certificates.infosys.length },
    { key: 'ibmSkillsBuild', label: 'IBM SkillsBuild', count: certificates.ibmSkillsBuild.length },
    { key: 'ibmBadge', label: 'IBM Badge', count: certificates.ibmBadge.length },
    { key: 'workshop', label: 'Workshop', count: certificates.workshop.length }
  ];

  return (
    <section id="certificates" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Certificates</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Professional certifications and achievements</p>
        </div>

        <Tabs defaultValue="technical" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 bg-white/50 backdrop-blur-sm border border-[#d02b5f]/20 p-2 rounded-xl mb-8">
            {certificateCategories.map((category) => (
              <TabsTrigger 
                key={category.key} 
                value={category.key}
                className="data-[state=active]:bg-[#d02b5f] data-[state=active]:text-white transition-all duration-300 rounded-lg font-medium"
              >
                {category.label}
                <Badge variant="secondary" className="ml-2 bg-[#f5e1da] text-[#d02b5f]">
                  {category.count}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          {certificateCategories.map((category) => (
            <TabsContent key={category.key} value={category.key} className="space-y-4">
              <div className="grid lg:grid-cols-2 gap-8">
                {certificates[category.key].map((cert, index) => (
                  <Card key={index} className="bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-[#d02b5f]/10 rounded-lg">
                          <Award className="text-[#d02b5f]" size={20} />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 bg-[#f5e1da]/50 px-3 py-1 rounded-full">
                          <Calendar size={14} className="text-[#d02b5f]" />
                          <span>{cert.year}</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg text-gray-900 leading-tight">
                        {cert.name}
                      </CardTitle>
                      <p className="text-[#d02b5f] font-semibold text-sm">{cert.issuer}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {cert.imageUrl ? (
                        <div className="space-y-4">
                          {/* Certificate Display */}
                        <div className="border-2 border-[#d02b5f]/20 rounded-lg overflow-hidden bg-white flex justify-center">
                          <img
                            src={cert.imageUrl}
                            alt={cert.name}
                            className="w-full max-w-md h-auto object-contain rounded-md"
                          />
                        </div>


                          <Button 
                            asChild
                            className="w-full bg-[#d02b5f] hover:bg-[#d02b5f]/90 text-white"
                          >
                            <a 
                              href={cert.imageUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-2"
                            >
                              <ExternalLink size={16} />
                              View Full Certificate
                            </a>
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                          <Award className="text-gray-400 mx-auto mb-4" size={48} />
                          <p className="text-gray-500 text-sm">Certificate coming soon...</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Placeholder slots for additional certificates */}
              <div className="grid lg:grid-cols-2 gap-8 mt-6">
                {Array.from({ length: Math.max(0, category.count - certificates[category.key].length) }).map((_, index) => (
                  <Card key={`placeholder-${index}`} className="bg-gray-50/70 backdrop-blur-sm border-2 border-dashed border-gray-300 shadow-sm">
                    <CardContent className="p-8 text-center">
                      <Award className="text-gray-400 mx-auto mb-4" size={32} />
                      <p className="text-gray-500 text-sm">Certificate slot available</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Certificates;