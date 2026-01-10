 import React, { useState } from 'react';
import { Mail, Calendar, Database, MessageCircle, Share2, Edit3, Menu, X, Star, TrendingUp, Users, CheckCircle, Linkedin, Twitter, Instagram, Facebook, Phone } from 'lucide-react';

export default function VAPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [selectedWork, setSelectedWork] = useState(0);
  
  
  const vaInfo = {
    name: 'Uzochukwu Precious',
    title: 'Professional Virtual Assistant',
    photoUrl: 'https://i.imgur.com/tinnLGr.jpeg', 
    email: 'uzochukwuprecious20@gmail.com',
    phone: '+234 901 882 0319',
    location: 'Remote • Available Worldwide',
    socials: {
      linkedin: 'https://linkedin.com/in/yourprofile',
      twitter: 'https://twitter.com/yourhandle',
      instagram: 'https://instagram.com/yourhandle',
      facebook: 'https://facebook.com/yourprofile'
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you shortly.');
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const services = [
    {
      icon: <Mail className="w-12 h-12" />,
      title: 'Email Management',
      description: 'Efficient inbox organization, email responses, and priority filtering to keep you focused on what matters.'
    },
    {
      icon: <Edit3 className="w-12 h-12" />,
      title: 'Page Revamp',
      description: 'Well tailored page design and landing page, customized to my clients taste.'
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      title: 'Calendar Management',
      description: 'Schedule coordination, appointment booking, and meeting arrangements to optimize your time.'
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: 'Data Entry & Research',
      description: 'Accurate data management, market research, and detailed reporting for informed decision-making.'
    },
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: 'Customer Support',
      description: 'Professional client communication, inquiry handling, and relationship management.'
    },
    {
      icon: <Share2 className="w-12 h-12" />,
      title: 'Social Media Management',
      description: 'Content scheduling, engagement monitoring, and brand presence maintenance across platforms.'
    },
    {
      icon: <Edit3 className="w-12 h-12" />,
      title: 'Content Creation',
      description: 'Blog posts, newsletters, and marketing copy crafted to engage your audience.'
    }
  ];

  const portfolioWork = [
   /* {
      title: 'E-Commerce Email Campaign',
      client: 'Online Retail Store',
      description: 'Managed customer email inbox with 200+ daily messages, achieving 95% response rate within 24 hours.',
      results: ['95% response rate', 'Customer satisfaction up 40%', '3-hour turnaround time'],
      category: 'Email Management'
    },*/
    {
      title: 'Social Media Growth Strategy',
      client: '',
      description: 'Developed and executed content calendar across 4 platforms, resulting in significant engagement growth.',
      results: ['100% follower increase', '500+ engagements/month', '15 posts per week'],
      category: 'Social Media'
    },
    {
      title: 'Executive Calendar Optimization',
      client: '',
      description: 'Streamlined scheduling system, coordinated meetings across 3 time zones, and reduced scheduling conflicts.',
      results: ['Zero double-bookings', '15+ meetings per month', '30% time savings'],
      category: 'Calendar Management'
    },
    {
      title: 'Customer Support Excellence',
      client: '',
      description: 'Handled customer inquiries via email, chat, and phone. Created FAQ documentation for common issues.',
      results: ['4.9/5 satisfaction score', '2-hour avg response'],
      category: 'Customer Support'
    }
  ];

  const testimonials = [
    {
      name: 'Kanu Chelsea',
      role: 'CEO of pad a girl child',
      text: 'The highlight reel and landing page you created are amazing, I love how they turned out. But what really inpresses me is your patients and willingness to make changes untill i am happy. You are so talented and easy to work with. Thanks again, I am so happy to have you on our team',
      rating: 5
    },
    {
      name: 'Unwind with Annie',
      role: 'Entrepreneur',
      text: 'Working with you is seamless. You handle pressure effectively and stay commited untill the job is completed.',
      rating: 4
    },
    {
      name: 'The Head Girl Of The Mic',
      role: 'Event Host',
      text: 'I am really impressed with how my page turned out, the revamp was unique and well worth th payment.',
      rating: 5
    }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '20+', label: 'Happy Clients' },
    { icon: <CheckCircle className="w-8 h-8" />, value: '100+', label: 'Tasks Completed' },
    { icon: <TrendingUp className="w-8 h-8" />, value: '98%', label: 'Satisfaction Rate' },
    { icon: <Star className="w-8 h-8" />, value: '2 Years', label: 'Experience' }
  ];

  const skills = [
    'Time Management',
    'Communication',
    'Organization',
    'Problem Solving',
    'Tech Savvy',
    'Attention to Detail'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-black/95 backdrop-blur-md border-b border-yellow-600/20">
        <nav className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
              {vaInfo.name}
            </div>
            
            <ul className="hidden md:flex gap-8">
              {['home', 'services', 'portfolio', 'testimonials', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-white hover:text-yellow-500 transition-colors font-medium capitalize"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-yellow-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <ul className="md:hidden mt-4 space-y-4">
              {['home', 'services', 'portfolio', 'testimonials', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-white hover:text-yellow-500 transition-colors font-medium capitalize block w-full text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl animate-pulse"></div>
        
        <div className="text-center relative z-10 max-w-4xl">
          {/* Profile Photo */}
          <div className="mb-8 animate-fadeIn">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-yellow-600 shadow-lg shadow-yellow-600/50">
              <img 
                src={vaInfo.photoUrl} 
                alt={vaInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            {vaInfo.name}
          </h1>
          <p className="text-2xl md:text-3xl text-yellow-500 font-semibold mb-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            {vaInfo.title}
          </p>
          <p className="text-lg text-gray-400 mb-6 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            {vaInfo.location}
          </p>
          
          {/* Social Links in Hero */}
          <div className="flex justify-center gap-4 mb-8 animate-fadeIn" style={{ animationDelay: '0.35s' }}>
            {vaInfo.socials.linkedin && (
              <a href="https://www.linkedin.com/in/precious-uzochukwu-a98163338?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                <Linkedin className="w-6 h-6" />
              </a>
            )}
            
            {vaInfo.socials.instagram && (
              <a href="https://www.instagram.com/preshandrevirtuals?igsh=cHIyZnAyenZ1cmJ3" target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                <Instagram className="w-6 h-6" />
              </a>
            )}
            {vaInfo.socials.facebook && (
              <a href="https://www.facebook.com/profile.php?id=61570050401344"target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                <Facebook className="w-6 h-6" />
              </a>
            )}
          </div>
          
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-900/50 border border-yellow-600/30 rounded-lg p-4">
                <div className="text-yellow-500 flex justify-center mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-yellow-600 to-yellow-400 text-black px-10 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-yellow-600/50 hover:-translate-y-1 transition-all duration-300 animate-fadeIn"
            style={{ animationDelay: '0.6s' }}
          >
            Get Started Today
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
            Services Offered
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-900/80 border border-yellow-600/30 rounded-2xl p-8 hover:-translate-y-2 hover:border-yellow-600 transition-all duration-300 group"
              >
                <div className="text-yellow-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-yellow-500 text-xl font-semibold mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
            Portfolio & Work Samples
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {portfolioWork.map((work, index) => (
              <div
                key={index}
                className="bg-gray-900/80 border border-yellow-600/30 rounded-2xl p-8 hover:border-yellow-600 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-yellow-500 mb-2">{work.title}</h3>
                    <p className="text-gray-400 text-sm">{work.client}</p>
                  </div>
                  <span className="bg-yellow-600/20 text-yellow-400 px-3 py-1 rounded-full text-xs">
                    {work.category}
                  </span>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">{work.description}</p>
                
                <div className="space-y-2">
                  <p className="text-yellow-500 font-semibold mb-3">Key Results:</p>
                  {work.results.map((result, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-300">
                      <CheckCircle className="w-4 h-4 text-yellow-500" />
                      <span>{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-900/80 border border-yellow-600/30 rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                
                <div className="border-t border-yellow-600/30 pt-4">
                  <p className="text-yellow-500 font-semibold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Profile Photo for About Section */}
              <div className="mb-8">
                <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-yellow-600 shadow-lg shadow-yellow-600/50">
                  <img 
                    src={vaInfo.photoUrl} 
                    alt={vaInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <h3 className="text-yellow-500 text-3xl font-semibold mb-6">
                Hi, I'm {vaInfo.name}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                With over 2 years of experience supporting entrepreneurs, executives, and growing businesses, I provide reliable and professional virtual assistant services tailored to your unique needs.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                My mission is to help you reclaim your time and focus on what you do best while I handle the administrative details with precision and care. Every client receives personalized attention and consistent quality.
              </p>
              
              {/* Contact Info */}
              <div className="bg-gray-900/50 border border-yellow-600/30 rounded-lg p-6 mb-8">
                <h4 className="text-yellow-500 font-semibold mb-4">Let's Connect</h4>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Mail className="w-5 h-5 text-yellow-500" />
                    <a href={`mailto:${vaInfo.email}`} className="hover:text-yellow-500 transition-colors">
                      {vaInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Phone className="w-5 h-5 text-yellow-500" />
                    <a href={`tel:${vaInfo.phone}`} className="hover:text-yellow-500 transition-colors">
                      {vaInfo.phone}
                    </a>
                  </div>
                </div>
                
                {/* Social Links */}
                <div className="pt-4 border-t border-yellow-600/30">
                  <p className="text-sm text-gray-400 mb-3">Follow me on social media</p>
                  <div className="flex gap-3">
                    {vaInfo.socials.linkedin && (
                      <a href={vaInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                    {vaInfo.socials.twitter && (
                      <a href={vaInfo.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                        <Twitter className="w-5 h-5" />
                      </a>
                    )}
                    {vaInfo.socials.instagram && (
                      <a href={vaInfo.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                        <Instagram className="w-5 h-5" />
                      </a>
                    )}
                    {vaInfo.socials.facebook && (
                      <a href={vaInfo.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 hover:scale-110 transition-all">
                        <Facebook className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-yellow-600/10 border-l-4 border-yellow-600 p-4 rounded text-white"
                  >
                    ✓ {skill}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-400/20 rounded-2xl p-16 text-center border-2 border-yellow-600/30">
              <div className="text-8xl mb-6">💼</div>
              <h3 className="text-yellow-500 text-2xl font-semibold mb-3">
                Professional Excellence
              </h3>
              <p className="text-gray-300 mb-6">
                Committed to delivering exceptional results
              </p>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-yellow-500" />
                  <span>Microsoft Office Suite Expert</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-yellow-500" />
                  <span>Google Workspace Certified</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-yellow-500" />
                  <span>CRM & Project Management</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="max-w-2xl mx-auto bg-gray-900/80 p-10 rounded-2xl border border-yellow-600/30">
            <div className="mb-6">
              <label htmlFor="name" className="block text-yellow-500 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/80 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:border-yellow-600 transition-colors"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="email" className="block text-yellow-500 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/80 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:border-yellow-600 transition-colors"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="service" className="block text-yellow-500 font-medium mb-2">
                Service Needed
              </label>
              <input
                type="text"
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                placeholder="e.g., Email Management"
                className="w-full px-4 py-3 bg-black/80 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:border-yellow-600 transition-colors"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-yellow-500 font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 bg-black/80 border border-yellow-600/30 rounded-lg text-white focus:outline-none focus:border-yellow-600 transition-colors resize-y"
              ></textarea>
            </div>
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-yellow-600 to-yellow-400 text-black py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-yellow-600/50 hover:-translate-y-1 transition-all duration-300"
            >
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/95 border-t border-yellow-600/20 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
           
          <p className="text-gray-400">
            &copy; 2025 {vaInfo.name} - Virtual Assistant Services. All rights reserved.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out backwards;
        }
      `}</style>
    </div>
  );
}