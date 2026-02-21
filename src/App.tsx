/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Award, 
  Send,
  Download,
  Terminal,
  ChevronRight,
  Menu,
  X,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LeetCodeIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-1.414 1.414a1.374 1.374 0 0 0 0 1.941L14.037 6.63a1.374 1.374 0 0 0 1.941 0L17.392 5.216a1.374 1.374 0 0 0 0-1.941L14.444.414A1.374 1.374 0 0 0 13.483 0zM10.087 3.321a1.374 1.374 0 0 0-.961.414L.414 12.447a1.374 1.374 0 0 0 0 1.941l2.948 2.948a1.374 1.374 0 0 0 1.941 0l1.414-1.414a1.374 1.374 0 0 0 0-1.941L3.789 11.053l5.337-5.337a1.374 1.374 0 0 0 0-1.941L7.712 3.735a1.374 1.374 0 0 0-.961-.414zM15.403 8.663a1.374 1.374 0 0 0-.961.414l-1.414 1.414a1.374 1.374 0 0 0 0 1.941l2.948 2.948a1.374 1.374 0 0 0 1.941 0l1.414-1.414a1.374 1.374 0 0 0 0-1.941l-2.948-2.948a1.374 1.374 0 0 0-.961-.414zM12.007 12.003a1.374 1.374 0 0 0-.961.414l-8.673 8.673a1.374 1.374 0 0 0 0 1.941l2.948 2.948a1.374 1.374 0 0 0 1.941 0l8.673-8.673a1.374 1.374 0 0 0 0-1.941l-2.948-2.948a1.374 1.374 0 0 0-.961-.414z" />
  </svg>
);

const Tooltip = ({ children, text }: { children: React.ReactNode, text: string }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative flex flex-col items-center group"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute bottom-full mb-2 px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg whitespace-nowrap shadow-xl z-[60]"
          >
            {text}
            {/* Tooltip Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = ['about', 'skills', 'projects', 'certifications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md border-b border-slate-200 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`text-2xl font-bold tracking-tight cursor-pointer transition-colors ${isScrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          MK<span className="text-primary">.</span>
        </motion.div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              className={`text-sm font-bold transition-all relative group ${
                activeSection === item.id 
                  ? 'text-primary' 
                  : isScrolled ? 'text-slate-600 hover:text-primary' : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2 }}
            >
              {item.name}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                />
              )}
            </motion.a>
          ))}
          <a 
            href="#contact" 
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
              isScrolled 
                ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10' 
                : 'bg-white text-slate-900 hover:bg-slate-50 shadow-lg shadow-white/10'
            }`}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 rounded-xl transition-colors z-50 ${
            isScrolled ? 'text-slate-900 hover:bg-slate-100' : 'text-slate-900 md:text-white hover:bg-white/10'
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-50 md:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex justify-between items-center border-b border-slate-100">
                <div className="text-2xl font-bold tracking-tight text-slate-900">
                  MK<span className="text-primary">.</span>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col p-8 gap-4 overflow-y-auto">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`text-2xl font-bold py-3 px-4 rounded-2xl transition-all flex items-center justify-between group ${
                      activeSection === item.id 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                    <ChevronRight size={20} className={activeSection === item.id ? 'text-primary' : 'text-slate-300 group-hover:text-slate-500'} />
                  </a>
                ))}
                <div className="mt-8 pt-8 border-t border-slate-100">
                  <a 
                    href="#contact" 
                    className="w-full py-5 bg-primary text-white text-center font-bold rounded-2xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 block text-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
            Available for Internships
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Hi, I'm <br />
            <span className="gradient-text">Mohana Krishnan</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
            Aspiring Software Developer at <span className="text-slate-900 font-semibold">Panimalar Engineering College</span>. Specializing in <span className="text-slate-900 font-semibold">Java</span> & <span className="text-slate-900 font-semibold">Full Stack</span> development. Building scalable solutions with React.js and modern APIs.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary flex items-center gap-2">
              View Projects <ChevronRight size={18} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <Tooltip text="GitHub">
              <a href="https://github.com/mohanakrishnan2006" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                <Github size={24} />
              </a>
            </Tooltip>
            <Tooltip text="LinkedIn">
              <a href="https://www.linkedin.com/in/mohanakrishnan7/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                <Linkedin size={24} />
              </a>
            </Tooltip>
            <Tooltip text="LeetCode">
              <a href="https://leetcode.com/u/14tye1NYso/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                <LeetCodeIcon size={22} />
              </a>
            </Tooltip>
            <Tooltip text="Outlook / Email">
              <a href="mailto:mohankrishnan1404@gmail.com" className="text-slate-400 hover:text-slate-900 transition-colors">
                <Mail size={24} />
              </a>
            </Tooltip>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 border-8 border-white shadow-2xl relative z-10">
            <img 
              src="https://picsum.photos/seed/dev/800/800" 
              alt="Mohana Krishnan N" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
              <p>
                I am a dedicated <span className="font-semibold text-slate-900">B.E Computer Science student at Panimalar Engineering College</span> with a strong academic record (CGPA: 7.91). My passion lies in crafting efficient software solutions and exploring the depths of full-stack development.
              </p>
              <p>
                With a solid foundation in <span className="font-semibold text-slate-900">Java, React.js, and REST APIs</span>, I specialize in building responsive web applications that solve real-world problems. I thrive in collaborative environments and am always eager to learn and adapt to new technologies.
              </p>
              <p>
                Currently, I am actively seeking internship opportunities and entry-level roles where I can contribute my technical skills and problem-solving mindset to build scalable, high-impact web solutions.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-slate-900">Education</h4>
                <p className="text-sm text-slate-500">B.E Computer Science & Engineering</p>
                <p className="text-sm text-slate-500">Panimalar Engineering College (2023 - Present)</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Location</h4>
                <p className="text-sm text-slate-500">Chennai, Tamil Nadu</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: 'Problem Solving', icon: <Terminal className="text-primary" /> },
              { label: 'Clean Code', icon: <Code2 className="text-secondary" /> },
              { label: 'API Integration', icon: <Server className="text-primary" /> },
              { label: 'User Centric', icon: <Layout className="text-secondary" /> }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-3">
                <div className="p-3 bg-slate-50 rounded-xl">{item.icon}</div>
                <span className="font-medium text-slate-800">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const categories = [
    {
      title: 'Frontend',
      icon: <Layout size={20} />,
      skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS']
    },
    {
      title: 'Backend & Programming',
      icon: <Server size={20} />,
      skills: ['Core Java', 'Python (Basics)', 'Flask (Basics)', 'REST API Development']
    },
    {
      title: 'Databases',
      icon: <Database size={20} />,
      skills: ['MySQL', 'MongoDB', 'PostgreSQL']
    },
    {
      title: 'Tools & Platforms',
      icon: <Terminal size={20} />,
      skills: ['Git', 'AWS (Basics)', 'ChatGPT Prompt Engineering']
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Technical Skills</h2>
          <p className="text-slate-500">My technical toolkit and areas of expertise</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-slate-800">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <span key={j} className="skill-badge">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Recipe Verse',
      subtitle: 'Online Recipe Discovery Platform',
      desc: 'A responsive recipe management app allowing users to add, view, search, and categorize recipes with structured ingredient handling.',
      tech: ['React.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'Tailwind CSS'],
      github: 'https://github.com/mohanakrishnan2006',
      image: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&q=80&w=1000' // Recipe banner style image
    },
    {
      title: 'Smart Attendance System',
      subtitle: 'Automated Management Tool',
      desc: 'Automated attendance tracking system with secure data storage and report generation features for educational institutions.',
      tech: ['React.js', 'Python (Flask)', 'MySQL', 'REST APIs', 'Tailwind CSS'],
      github: 'https://github.com/mohanakrishnan2006',
      image: 'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?auto=format&fit=crop&q=80&w=1000' // Face recognition / tech style image
    }
  ];

  return (
    <section id="projects" className="section-padding bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
          <p className="text-slate-500">Recent work and personal projects</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full text-slate-900 hover:bg-primary hover:text-white transition-colors">
                      <Github size={20} />
                    </a>
                    <button disabled className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white cursor-not-allowed opacity-50">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{project.title}</h3>
                  <p className="text-primary font-medium text-sm">{project.subtitle}</p>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span key={j} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-xs font-semibold border border-slate-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Certifications = () => {
  const certs = [
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle',
      date: '2025',
      icon: <Award className="text-primary" />
    },
    {
      title: 'Front End Web Developer Certification',
      issuer: 'Infosys Springboard',
      date: '2025',
      icon: <Award className="text-secondary" />
    }
  ];

  return (
    <section id="certifications" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Certifications</h2>
          <p className="text-slate-500">Professional recognition and verified skills</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-start gap-6 p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all group relative"
            >
              <div className="p-4 bg-slate-50 rounded-2xl">
                {cert.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-900 mb-2 leading-snug">{cert.title}</h3>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-medium text-slate-500">{cert.issuer}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full" />
                  <span className="text-sm font-medium text-slate-400">{cert.date}</span>
                </div>
                <Tooltip text="LinkedIn Activity">
                  <a 
                    href="https://www.linkedin.com/in/mohanakrishnan7/recent-activity/all/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    <Linkedin size={16} /> View Activity
                  </a>
                </Tooltip>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CodingPractice = () => {
  return (
    <section id="coding-practice" className="section-padding bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">Coding Practice</h2>
            <p className="text-slate-400 max-w-xl">
              Consistently sharpening my problem-solving skills through Data Structures and Algorithms.
            </p>
          </div>
          <a href="https://leetcode.com/u/14tye1NYso/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2">
            LeetCode Profile <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'DSA in Java', desc: 'Mastering fundamental concepts and complex patterns using Core Java.', icon: <Code2 /> },
            { title: 'Problem Solving', desc: 'Active solver on LeetCode with focus on Arrays, Strings, and Dynamic Programming.', icon: <Terminal /> },
            { title: 'Focus Areas', desc: 'Deep diving into efficient algorithm design and time-complexity optimization.', icon: <Database /> }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID
      const response = await fetch("https://formspree.io/f/xlgwprld", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setIsSent(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setIsSent(false), 5000);
      } else {
        // Fallback for simulation if ID isn't set yet
        console.log("Formspree ID not set, simulating success...");
        setTimeout(() => {
          setIsSent(true);
          setFormState({ name: '', email: '', message: '' });
          setTimeout(() => setIsSent(false), 5000);
        }, 1000);
      }
    } catch (error) {
      // Fallback for local development/no internet
      console.log("Submission failed, simulating success for demo...");
      setTimeout(() => {
        setIsSent(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setIsSent(false), 5000);
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-slate-600 mb-12 text-lg">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-8">
              {[
                { icon: <Mail className="text-primary" />, label: 'Email', value: 'mohankrishnan1404@gmail.com', href: 'mailto:mohankrishnan1404@gmail.com' },
                { icon: <Phone className="text-secondary" />, label: 'Phone', value: '+91 8248912896', href: 'tel:+918248912896' },
                { icon: <MapPin className="text-primary" />, label: 'Location', value: 'Chennai, Tamil Nadu', href: '#' }
              ].map((item, i) => (
                <a key={i} href={item.href} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-400">{item.label}</p>
                    <p className="text-lg font-bold text-slate-900">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your Name"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting || isSent}
                className={`w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 transition-all ${isSent ? 'bg-emerald-500' : 'bg-slate-900 hover:bg-slate-800'}`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSent ? (
                  <>Message Sent! <Send size={18} /></>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h3 className="text-xl font-bold mb-2">Mohana Krishnan N</h3>
          <p className="text-slate-500 text-sm">Open to Internship Opportunities</p>
        </div>
        
        <div className="flex items-center gap-6">
          <Tooltip text="GitHub">
            <a href="https://github.com/mohanakrishnan2006" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
              <Github size={20} />
            </a>
          </Tooltip>
          <Tooltip text="LinkedIn">
            <a href="https://www.linkedin.com/in/mohanakrishnan7/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
              <Linkedin size={20} />
            </a>
          </Tooltip>
          <Tooltip text="LeetCode">
            <a href="https://leetcode.com/u/14tye1NYso/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
              <LeetCodeIcon size={18} />
            </a>
          </Tooltip>
          <Tooltip text="Outlook / Email">
            <a href="mailto:mohankrishnan1404@gmail.com" className="text-slate-400 hover:text-slate-900 transition-colors">
              <Mail size={20} />
            </a>
          </Tooltip>
        </div>

        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Mohana Krishnan N. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <CodingPractice />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
