import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Trophy, Calendar, Star, Award } from 'lucide-react';
import { portfolioData } from '../mock';

const Achievements = () => {
  const { achievements } = portfolioData;

  const achievementCategories = [
    { key: 'academic', label: 'Academic', count: achievements.academic.length, icon: Trophy },
    { key: 'technical', label: 'Paper presentation', count: achievements.technical.length, icon: Trophy },
    { key: 'nptel', label: 'NPTEL', count: achievements.nptel.length, icon: Trophy },
    { key: 'marketing', label: 'Marketing Quiz', count: achievements.marketing.length, icon: Star },
    { key: 'conference', label: 'Conference', count: achievements.conference.length, icon: Award }
  ];

  return (
    <section id="achievements" className="py-20 px-4 bg-white/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Achievements</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Recognition and accomplishments</p>
        </div>

        <Tabs defaultValue="academic" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-white/50 backdrop-blur-sm border border-[#d02b5f]/20 p-2 rounded-xl mb-8">
            {achievementCategories.map((category) => (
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

          {achievementCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <TabsContent key={category.key} value={category.key} className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {achievements[category.key].map((achievement, index) => (
                    <Card key={index} className="bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-3 bg-[#d02b5f]/10 rounded-lg">
                            <IconComponent className="text-[#d02b5f]" size={24} />
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 bg-[#f5e1da]/50 px-3 py-1 rounded-full">
                            <Calendar size={14} className="text-[#d02b5f]" />
                            <span>{achievement.year}</span>
                          </div>
                        </div>
                        <CardTitle className="text-xl text-gray-900">
                          {achievement.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        {/* Inserted image rendering */}
                        {achievement.imageUrl && (
                          <img
                            src={achievement.imageUrl}
                            alt={achievement.title}
                            className="w-full h-auto object-contain rounded-lg mb-4"
                          />
                        )}
                        <p className="text-gray-700 leading-relaxed">
                          {achievement.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Placeholder slots for additional achievements */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {Array.from({ length: Math.max(0, category.count - achievements[category.key].length) }).map((_, index) => (
                    <Card key={`placeholder-${index}`} className="bg-gray-50/70 backdrop-blur-sm border-2 border-dashed border-gray-300 shadow-sm">
                      <CardContent className="p-8 text-center">
                        <IconComponent className="text-gray-400 mx-auto mb-4" size={32} />
                        <p className="text-gray-500 text-sm">Achievement slot available</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
};

export default Achievements;
