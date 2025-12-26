import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Code, Briefcase, GraduationCap, Folder } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const skills = {
    frameworks: ['Vue.js', 'Angular 13', 'React', 'Laravel', 'OutSystems', 'Tailwind CSS', 'Vuex', 'Socket.IO'],
    languages: ['JavaScript (ES6+)', 'TypeScript', 'PHP', 'Java', 'HTML5', 'CSS3'],
    tools: ['Git', 'Docker', 'Axios', 'RESTful APIs', 'Liferay JSP']
  };

  const experience = [
    {
      company: 'Yuro Thailand',
      role: 'Frontend Developer',
      period: '2024 – 2025',
      description: 'Leading frontend development for high-concurrency betting systems'
    },
    {
      company: 'BuzzFreeze',
      role: 'Software Developer',
      period: '2021 – 2024',
      description: 'Developed enterprise solutions for government and corporate clients'
    },
    {
      company: 'Innosoft KMUTT',
      role: 'Frontend Engineer',
      period: '2022 – 2023',
      description: 'Built banking and cloud portal solutions with modern frameworks'
    },
    {
      company: 'American Financial Network',
      role: 'Junior Developer',
      period: '2020 – 2021',
      description: 'Developed financial mortgage operation portals'
    }
  ];

  const projects = [
    {
      name: 'The Honest Bet',
      company: 'Yuro Thailand',
      tech: 'Vue.js, Socket.IO',
      description: 'Engineered a high-concurrency betting system featuring real-time soccer odds integration via WebSockets. Developed core modules including user authentication, digital wallet management, and notification system.'
    },
    {
      name: 'N2N Krungthai Bank',
      company: 'Innosoft KMUTT',
      tech: 'Angular 13',
      description: 'Refined frontend architecture for banking services, focusing on secure data visualization and API consumption. Improved UX with responsive components tailored to banking requirements.'
    },
    {
      name: 'rCloud Portal',
      company: 'Innosoft KMUTT',
      tech: 'Angular 13',
      description: 'Led migration of legacy PHP Laravel pages to modern Angular framework. Integrated complex backend APIs with dynamic data tables and interactive forms.'
    },
    {
      name: 'Egency Office of Industrial Economics',
      company: 'BuzzFreeze',
      tech: 'PHP Laravel',
      description: 'Developed automated PDF generation engine to convert digital form data into standardized government documents.'
    },
    {
      name: 'PTT E-Work Permit',
      company: 'BuzzFreeze',
      tech: 'OutSystems (Low Code)',
      description: 'Architected core interface screens for enterprise-level safety permit system. Designed and optimized relational database structures.'
    },
    {
      name: 'OMB Portal',
      company: 'American Financial Network',
      tech: 'Java JSP',
      description: 'Developed responsive web portal using Liferay framework to support financial mortgage operations.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">

            </h1>
            <div className="flex gap-6">
              {['about', 'experience', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section
                      ? 'text-blue-400'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-blue-400" />
            <span className="text-slate-400">Bangkok, Thailand</span>
          </div>
          <h1 className="text-6xl font-bold mb-4">
            Thienthai Chotchaicharin
          </h1>
          <p className="text-2xl text-slate-300 mb-6">Frontend Developer</p>
          <p className="text-lg text-slate-400 max-w-3xl leading-relaxed mb-8">
            5+ years of experience specializing in building scalable web applications. 
            Proficient in Vue.js, Angular, and PHP, with a strong background in real-time 
            data integration and UI/UX optimization.
          </p>
          <div className="flex gap-6 items-center text-slate-300">
            <a href="mailto:thienthai1165@gmail.com" className="flex items-center gap-2 hover:text-white">
              <Mail className="w-5 h-5 text-blue-400" />
              <span>thienthai1165@gmail.com</span>
            </a>
            <a href="tel:091-721-8356" className="flex items-center gap-2 hover:text-white">
              <Phone className="w-5 h-5 text-green-400" />
              <span>091-721-8356</span>
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="w-8 h-8 text-blue-400" />
            <h2 className="text-4xl font-bold">Technical Skills</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Frameworks & Libraries</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-semibold mb-4 text-green-400">Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-8 h-8 text-blue-400" />
            <h2 className="text-4xl font-bold">Work Experience</h2>
          </div>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <div key={index} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-semibold text-blue-400">{job.role}</h3>
                    <p className="text-xl text-slate-300">{job.company}</p>
                  </div>
                  <span className="text-slate-400 bg-slate-700 px-4 py-1 rounded-full">
                    {job.period}
                  </span>
                </div>
                <p className="text-slate-400">{job.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-800/50 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Folder className="w-8 h-8 text-blue-400" />
            <h2 className="text-4xl font-bold">Key Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-900/50 p-6 rounded-xl border border-slate-700 hover:border-purple-500 transition-colors">
                <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                <div className="flex gap-2 mb-3">
                  <span className="text-sm text-blue-400">{project.company}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-sm text-slate-400">{project.tech}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-8 h-8 text-blue-400" />
            <h2 className="text-4xl font-bold">Education</h2>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <h3 className="text-2xl font-semibold text-blue-400 mb-2">
              Bachelor of Science in Computer Science
            </h3>
            <p className="text-xl text-slate-300">Mahidol University International College</p>
            <p className="text-slate-400 mt-2">Bangkok, Thailand</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/50 scroll-mt-24">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="flex justify-center gap-6">
            <a href="mailto:thienthai1165@gmail.com" className="flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors text-lg">
              <Mail className="w-6 h-6" />
              thienthai1165@gmail.com
            </a>
            <a href="tel:091-721-8356" className="flex items-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-lg">
              <Phone className="w-6 h-6" />
              091-721-8356
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Thienthai Chotchaicharin. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}