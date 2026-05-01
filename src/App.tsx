import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail, ExternalLink, ArrowRight, Star, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from './constants';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink font-sans selection:bg-brand-yellow selection:text-brand-ink">
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full sm:w-[calc(100%-3rem)] max-w-2xl px-4">
        <div className="bg-brand-bg/80 backdrop-blur-md px-6 h-14 rounded-2xl flex items-center justify-between border-2 border-brand-ink brutal-shadow">
          <a href="#" className="text-xl font-display tracking-tight flex items-center gap-2">
            <motion.span 
              whileHover={{ rotate: 180 }}
              className="w-7 h-7 bg-brand-ink rounded flex items-center justify-center text-brand-bg"
            >
              UK
            </motion.span>
            PORTFOLIO
          </a>
          
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
            <a href="#projects" className="hover:text-brand-accent transition-colors">Works</a>
            <a href="#education" className="hover:text-brand-accent transition-colors">Education</a>
          </div>
        </div>
      </nav>
      
      <main className="pt-24 min-h-screen">
        {children}
      </main>
      
      <footer className="py-20 border-t-2 border-brand-ink/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-8">
          <div className="text-[12vw] font-display opacity-5 select-none leading-none tracking-tighter uppercase md:whitespace-nowrap">
            {PORTFOLIO_DATA.about.name}
          </div>
          <div className="text-center text-brand-ink/40 text-[10px] font-mono tracking-widest uppercase">
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.about.name} • BUILT WITH INTENTION
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const { about, projects, skills, education } = PORTFOLIO_DATA;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 overflow-hidden">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col justify-center py-20 relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 pointer-events-none"
          >
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 right-10 w-32 h-32 bg-brand-yellow rounded-3xl brutal-border hidden lg:block"
            />
            <motion.div 
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-10 w-24 h-24 bg-brand-accent rounded-full brutal-border hidden lg:block"
            />
          </motion.div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 sm:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-1/2"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", damping: 10 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-yellow brutal-border brutal-shadow mb-8 font-bold text-xs uppercase"
              >
                <Star size={14} /> Available for hire
              </motion.div>
              
              <h1 className="text-[10vw] sm:text-[8vw] lg:text-[7vw] font-display leading-[0.85] tracking-tight mb-8 uppercase">
                <motion.span
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="block"
                >
                  {about.name.split(' ')[0]}
                </motion.span>
                <motion.span
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="block text-brand-bg lg:ml-[5vw]"
                  style={{ WebkitTextStroke: '2px var(--color-brand-ink)' }}
                >
                  {about.name.split(' ')[1]}
                </motion.span>
              </h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-xl sm:text-2xl font-medium max-w-xl leading-snug mb-8"
              >
                {about.role}. <span className="opacity-40">{about.bio}</span>
              </motion.p>
              
              <a href="#projects" className="group w-fit block">
                <div className="flex items-center gap-4 bg-brand-ink text-brand-bg px-8 py-4 rounded-2xl brutal-shadow hover:-translate-y-1 transition-all">
                  <span className="font-bold uppercase tracking-wider text-sm">View Work</span>
                  <ArrowRight size={20} />
                </div>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: -2 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="w-full max-w-md lg:max-w-none lg:w-1/2 relative group"
            >
              <div className="absolute inset-0 bg-brand-yellow rounded-[3rem] brutal-border brutal-shadow translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-all duration-500" />
              <div className="relative bg-brand-bg brutal-border rounded-[3rem] overflow-hidden aspect-square shadow-2xl flex items-center justify-center">
                {about.avatar && (
                  <img 
                    src={about.avatar} 
                    alt={about.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  />
                )}
                <div className="absolute inset-0 bg-brand-accent/5 mix-blend-multiply pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 border-t-4 border-brand-ink">
          <div className="flex items-center gap-6 mb-20">
            <h2 className="text-6xl font-display uppercase italic">Projects</h2>
            <div className="h-1 flex-1 bg-brand-ink" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={40} className="text-brand-yellow" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="bg-white brutal-border brutal-shadow p-6 transition-transform group-hover:-translate-y-2 group-hover:-translate-x-2">
                  <div className="aspect-[16/10] overflow-hidden bg-brand-bg brutal-border mb-6 group-hover:grayscale-0 md:grayscale transition-all duration-500">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-3xl font-display uppercase leading-none">{project.title}</h3>
                    <a href={project.link} target="_blank" rel="noreferrer" className="p-3 bg-brand-ink text-brand-bg rounded-lg hover:bg-brand-accent transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                  <p className="text-sm opacity-60 mb-6 leading-relaxed line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-brand-yellow text-[10px] font-bold uppercase border-2 border-brand-ink rounded shadow-[2px_2px_0px_var(--color-brand-ink)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-32 border-t-4 border-brand-ink bg-brand-ink text-brand-bg mx-[-1.5rem] px-6">
          <h2 className="text-4xl font-display uppercase mb-16 text-center tracking-widest italic opacity-50">Expertise / Tech Stack</h2>
          <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
            {skills.flatMap(s => s.items).map((skill, i) => (
              <motion.div
                key={i}
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                whileDrag={{ scale: 1.2, zIndex: 50 }}
                whileHover={{ scale: 1.1, rotate: (i % 2 === 0 ? 5 : -5) }}
                className="px-8 py-4 bg-brand-bg text-brand-ink brutal-border shadow-[4px_4px_0px_var(--color-brand-yellow)] font-bold text-xl cursor-grab active:cursor-grabbing uppercase tracking-tighter"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-32 border-t-4 border-brand-ink">
          <h2 className="text-6xl font-display uppercase mb-16 underline decoration-brand-accent decoration-8 underline-offset-8">Education</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <motion.div
                key={edu.id}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="p-10 bg-white brutal-border hover:bg-brand-bg transition-colors flex flex-col md:flex-row gap-8 items-start md:items-center group"
              >
                <div className="w-full md:w-48">
                  <span className="font-mono text-xs font-bold px-3 py-1 bg-brand-ink text-brand-bg block w-fit rounded">{edu.period}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-display uppercase group-hover:text-brand-accent transition-colors">{edu.school}</h3>
                  <h4 className="text-sm font-bold opacity-40 uppercase tracking-[0.2em]">{edu.degree}</h4>
                </div>
                <div className="md:max-w-md">
                  <p className="opacity-70 text-sm leading-relaxed">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-32">
          <div className="bg-brand-accent brutal-border brutal-shadow p-12 md:p-32 text-center rounded-[4rem] relative overflow-hidden group">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-80 h-80 bg-brand-yellow rounded-full blur-[100px] opacity-30"
            />
            
            <div className="relative z-10">
              <h2 className="text-[10vw] font-display leading-none mb-12 uppercase italic">Let's Connect</h2>
              <div className="flex flex-col md:flex-row justify-center items-center gap-10">
                <a 
                  href={`mailto:${about.email}`} 
                  className="group flex items-center gap-4 bg-brand-ink text-brand-bg px-12 py-6 rounded-full font-bold text-2xl hover:scale-105 transition-all brutal-shadow"
                >
                  SAY HELLO <Mail size={32} />
                </a>
                <div className="flex gap-6">
                  <a href={about.social.github} target="_blank" rel="noreferrer" className="w-16 h-16 brutal-border bg-white text-brand-ink flex items-center justify-center rounded-2xl hover:-rotate-12 transition-transform shadow-xl">
                    <Github size={32} />
                  </a>
                  <a href={about.social.linkedin} target="_blank" rel="noreferrer" className="w-16 h-16 brutal-border bg-white text-brand-ink flex items-center justify-center rounded-2xl hover:rotate-12 transition-transform shadow-xl">
                    <Linkedin size={32} />
                  </a>
                  {about.social.twitter && (
                    <a href={about.social.twitter} target="_blank" rel="noreferrer" className="w-16 h-16 brutal-border bg-white text-brand-ink flex items-center justify-center rounded-2xl hover:-rotate-12 transition-transform shadow-xl">
                      <Twitter size={32} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
