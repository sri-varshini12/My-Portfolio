import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Database, Wrench, Lightbulb, Layers } from 'lucide-react';
import { portfolioData } from '../mock';

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: skills.programming,
      color: 'bg-[#d02b5f]'
    },
    {
      title: 'Frameworks & Libraries',
      icon: Layers,
      skills: skills.frameworks,
      color: 'bg-[#d02b5f]/80'
    },
    {
      title: 'Databases',
      icon: Database,
      skills: skills.databases,
      color: 'bg-[#d02b5f]/60'
    },
    {
      title: 'Tools & Technologies',
      icon: Wrench,
      skills: skills.tools,
      color: 'bg-[#d02b5f]/40'
    },
    {
      title: 'Other Skills',
      icon: Lightbulb,
      skills: skills.others,
      color: 'bg-[#d02b5f]/20'
    }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Technical expertise and proficiencies</p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-3 ${category.color} rounded-lg`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                  </div>
                  <CardTitle className="text-xl text-gray-900">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="secondary"
                        className="bg-[#f5e1da] text-[#d02b5f] hover:bg-[#d02b5f] hover:text-white transition-all duration-300 cursor-default font-medium px-3 py-1"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;