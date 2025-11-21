import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ExternalLink, Github, Code } from 'lucide-react';
import { portfolioData } from '../mock';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Featured work and personal projects</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-[#d02b5f]/10 rounded-lg">
                    <Code className="text-[#d02b5f]" size={24} />
                  </div>
                  <CardTitle className="text-xl text-gray-900">
                    {project.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="bg-[#f5e1da] text-[#d02b5f] font-medium"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    asChild
                    className="bg-[#d02b5f] hover:bg-[#d02b5f]/90 text-white"
                  >
                    <a 
                      href="https://github.com/sri-varshini12/SD_Salary_pred.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </Button>
                  <Button 
                    asChild
                    className="bg-[#d02b5f] hover:bg-[#d02b5f]/90 text-white"
                  >
                    <a 
                      href="https://github.com/sri-varshini12/Traffic_congestion.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </Button>

                </div>
              </CardContent>
            </Card>
          ))}

          {/* Placeholder for additional projects */}
          <Card className="bg-gray-50/70 backdrop-blur-sm border-2 border-dashed border-gray-300 shadow-sm">
            <CardContent className="p-12 text-center">
              <Code className="text-gray-400 mx-auto mb-6" size={48} />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">More Projects Coming Soon</h3>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;