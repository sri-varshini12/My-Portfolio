import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { portfolioData } from '../mock';

const Contact = () => {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone}`
    },
    {
      icon: MapPin,
      label: 'Location',
      value: contact.address,
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-white/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-[#d02b5f] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Let's discuss opportunities and collaborations</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-gray-900">
                  <MessageSquare className="text-[#d02b5f]" size={24} />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-center gap-4 p-4 bg-[#f5e1da]/30 rounded-lg">
                      <div className="p-3 bg-[#d02b5f]/10 rounded-lg">
                        <IconComponent className="text-[#d02b5f]" size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 font-medium">{info.label}</p>
                        {info.href ? (
                          <a 
                            href={info.href}
                            className="text-gray-900 hover:text-[#d02b5f] transition-colors duration-200 font-medium"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-gray-900 font-medium">{info.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-[#d02b5f] to-[#d02b5f]/80 text-white shadow-lg">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Ready to collaborate?</h3>
                <p className="text-white/90 mb-6">
                  I'm always interested in discussing new opportunities and exciting projects.
                </p>
                <Button 
                  asChild
                  className="bg-white text-[#d02b5f] hover:bg-gray-100 font-medium px-8 py-3 rounded-full"
                >
                  <a href={`mailto:${contact.email}`}>
                    <Mail className="mr-2" size={18} />
                    Send Email
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-white/70 backdrop-blur-sm border border-[#d02b5f]/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-xl text-gray-900">
                <Send className="text-[#d02b5f]" size={24} />
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-[#d02b5f]/20 focus:border-[#d02b5f] focus:ring-[#d02b5f]/20"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-[#d02b5f]/20 focus:border-[#d02b5f] focus:ring-[#d02b5f]/20"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="border-[#d02b5f]/20 focus:border-[#d02b5f] focus:ring-[#d02b5f]/20"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="border-[#d02b5f]/20 focus:border-[#d02b5f] focus:ring-[#d02b5f]/20 resize-none"
                    placeholder="Tell me about your project or inquiry..."
                  />
                </div>
                
                <Button 
                  type="submit"
                  className="w-full bg-[#d02b5f] hover:bg-[#d02b5f]/90 text-white py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-[1.02]"
                >
                  <Send className="mr-2" size={18} />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;