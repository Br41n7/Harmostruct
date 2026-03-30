import React, { useState, useRef } from 'react';
import { 
  CheckCircle2, MapPin, Phone, Mail, Clock, Send, Upload, 
  Filter, ExternalLink, ChevronRight, HardHat, Zap, Settings, 
  PencilRuler, Calendar, Briefcase, Users, Target, Award,
  Search, FileText, Check, ArrowRight, Star, Linkedin, Instagram, Facebook, Twitter
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { cn } from '../utils';
import { Page, Service, Project } from '../types';
import { SERVICES, PROJECTS, TEAM, JOBS } from '../constants';

// Mock icon for ShieldCheck
export const ShieldCheck = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

export const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-primary pt-32 pb-24" aria-labelledby="hero-heading">
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0 opacity-60"
        >
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
            alt="Construction site" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/80 to-primary"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-8">
              <span className="w-16 h-1 bg-accent rounded-full"></span>
              <span className="text-accent font-bold uppercase tracking-[0.4em] text-[10px]">Engineering the Future</span>
            </motion.div>
            
            <motion.h1 
              id="hero-heading"
              variants={itemVariants}
              className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white leading-[0.9] mb-10 tracking-tighter"
            >
              BUILDING <br />
              <span className="text-gradient">EXCELLENCE</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl font-light"
            >
              Harmostruct Company delivers world-class technical solutions across civil, electrical, and mechanical sectors with an unwavering commitment to precision.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-6"
            >
              <button 
                onClick={() => setPage('quote')}
                className="btn-primary group !px-8 !py-4 text-base"
              >
                Request Quote <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
              <button 
                onClick={() => setPage('projects')}
                className="btn-outline !text-white !border-white/20 hover:!border-accent hover:!text-accent !px-8 !py-4 text-base"
              >
                Our Portfolio
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-bold">Discover More</span>
          <div className="w-px h-20 bg-gradient-to-b from-accent to-transparent"></div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 -mt-10 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Projects Completed', value: '250+' },
              { label: 'Expert Engineers', value: '45+' },
              { label: 'Years Experience', value: '15+' },
              { label: 'Client Satisfaction', value: '99%' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="text-4xl font-display font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section-padding bg-white overflow-hidden" aria-labelledby="about-intro-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white"
              >
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                  alt="Harmostruct engineers collaborating on a technical project" 
                  className="w-full h-auto scale-105 hover:scale-100 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-0"></div>
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-0"></div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 left-10 bg-primary text-white p-10 rounded-3xl shadow-2xl hidden md:block max-w-[240px] border border-white/10"
              >
                <Award className="w-12 h-12 text-accent mb-6" />
                <p className="font-bold text-xl leading-tight">ISO 9001:2015 Certified Excellence</p>
              </motion.div>
            </div>

            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-4 mb-8">
                  <span className="w-12 h-0.5 bg-accent"></span>
                  <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Who We Are</span>
                </div>
                <h3 id="about-intro-heading" className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-[1.1]">
                  Your Trusted Partner in <br />
                  <span className="text-accent italic font-light">Engineering Innovation</span>
                </h3>
                <p className="text-muted text-lg mb-10 leading-relaxed font-light">
                  Harmostruct Company is a multi-disciplinary engineering firm dedicated to providing high-quality technical services. We combine decades of expertise with modern technology to deliver solutions that are efficient, cost-effective, and sustainable.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-14">
                  {[
                    'Multi-disciplinary Expertise',
                    'Safety & Quality Standards',
                    'Innovative Digital Design',
                    'Rigorous Quality Control'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center group">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mr-4 group-hover:bg-accent transition-colors duration-300">
                        <CheckCircle2 className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-primary font-bold text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setPage('about')}
                  className="btn-outline group !px-10"
                >
                  Learn More About Us <ChevronRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="section-padding bg-surface relative overflow-hidden" aria-labelledby="services-highlight-heading">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -mr-48 -mt-48"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 mb-8"
              >
                <span className="w-12 h-0.5 bg-accent"></span>
                <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Our Expertise</span>
              </motion.div>
              <h3 id="services-highlight-heading" className="text-4xl md:text-5xl font-bold text-primary leading-[1.1]">
                Comprehensive Engineering <br />
                <span className="text-muted font-light italic">for a Modern World</span>
              </h3>
            </div>
            <button 
              onClick={() => setPage('services')}
              className="mt-8 md:mt-0 btn-outline !px-8"
            >
              View All Services
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service, i) => {
              const Icon = { HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase }[service.icon] || Settings;
              return (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-card p-10 group cursor-pointer relative overflow-hidden !bg-white/40 hover:!bg-white/80 transition-all duration-500"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                  <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-500 shadow-2xl shadow-primary/30 group-hover:shadow-accent/40">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-primary mb-4">{service.title}</h4>
                  <p className="text-muted text-base mb-8 leading-relaxed font-light">{service.description}</p>
                  <div className="flex items-center text-accent font-bold text-sm group-hover:translate-x-3 transition-transform">
                    Explore Service <ArrowRight className="ml-3 w-5 h-5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-primary text-white overflow-hidden relative" aria-labelledby="why-choose-us-heading">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 skew-x-12 translate-x-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-4 mb-8">
                  <span className="w-12 h-0.5 bg-accent"></span>
                  <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Why Choose Harmostruct</span>
                </div>
                <h3 id="why-choose-us-heading" className="text-4xl md:text-5xl font-bold mb-10 leading-tight">
                  Excellence is Not an Act, <br />
                  <span className="text-accent italic font-light">But a Habit</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  {[
                    { icon: Target, title: 'Precision', desc: 'Meticulous attention to detail in every calculation and design.' },
                    { icon: Users, title: 'Expert Team', desc: 'Highly qualified engineers with decades of combined experience.' },
                    { icon: Clock, title: 'Timely Delivery', desc: 'We value your time and adhere strictly to project timelines.' },
                    { icon: ShieldCheck, title: 'Safety First', desc: 'Uncompromising commitment to safety and quality standards.' },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="group"
                      >
                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:bg-accent transition-colors duration-300">
                          <Icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
                        </div>
                        <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-[3rem] overflow-hidden border-8 border-white/5 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern architectural engineering project" 
                  className="w-full h-auto scale-110 hover:scale-100 transition-transform duration-1000"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 -left-10 bg-accent p-10 rounded-3xl shadow-2xl"
              >
                <div className="text-5xl font-display font-bold mb-2">15+</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em]">Years of Excellence</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-32 bg-white" aria-labelledby="featured-projects-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-4 mb-8">
                <span className="w-12 h-0.5 bg-accent"></span>
                <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Our Portfolio</span>
              </div>
              <h3 id="featured-projects-heading" className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                Engineering Feats <br />
                <span className="text-muted font-light italic">that Define Us</span>
              </h3>
            </div>
            <button 
              onClick={() => setPage('projects')}
              className="mt-10 md:mt-0 btn-outline group !px-10"
            >
              View All Projects <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -15 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-[2rem] mb-8 aspect-[4/5] shadow-xl">
                  <motion.img 
                    src={project.image} 
                    alt={project.title} 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                    <p className="text-gray-200 text-sm leading-relaxed mb-6 line-clamp-3">{project.description}</p>
                    <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300">{project.title}</h4>
                <p className="text-accent font-bold uppercase tracking-[0.2em] text-[10px] mt-3">{project.category} Engineering</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-surface relative overflow-hidden" aria-labelledby="testimonials-heading">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -ml-48 -mt-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-4 mb-6">
              <span className="w-8 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Testimonials</span>
              <span className="w-8 h-0.5 bg-accent"></span>
            </div>
            <h3 id="testimonials-heading" className="text-4xl md:text-5xl font-bold text-primary">What Our Clients Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: 'John Doe', role: 'Project Manager, City Council', text: 'Harmostruct delivered our bridge project ahead of schedule and with exceptional quality. Their team is professional and highly skilled.' },
              { name: 'Sarah Smith', role: 'CEO, PowerGen Ltd', text: 'The electrical installations provided by Harmostruct were top-notch. Their attention to safety and efficiency is unmatched in the industry.' },
              { name: 'Michael Brown', role: 'Director, BuildRight Construction', text: 'We have partnered with Harmostruct on several projects. Their engineering designs are always innovative and practical.' },
            ].map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 relative !bg-white/60"
              >
                <div className="flex text-accent mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-primary/80 italic mb-8 text-base leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-primary text-base">{t.name}</div>
                    <div className="text-[10px] text-accent font-bold uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
                <div className="absolute top-10 right-10 opacity-10">
                  <FileText className="w-12 h-12 text-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-primary" aria-labelledby="cta-heading-home">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000" 
            alt="Construction background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent/20 z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 id="cta-heading-home" className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Ready to Start Your Next <br />
              <span className="text-accent italic font-light">Engineering Project?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Contact us today for a free consultation and let our experts help you bring your vision to life with precision and excellence.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button 
                onClick={() => setPage('quote')}
                className="btn-primary !px-10 !py-5 text-lg shadow-2xl shadow-accent/40"
              >
                Request a Quote
              </button>
              <button 
                onClick={() => setPage('contact')}
                className="btn-outline !text-white !border-white/20 hover:!border-accent hover:!text-accent !px-10 !py-5 text-lg"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
// --- Shared Components ---

const PageHeader = ({ title, subtitle, bgImage }: { title: string; subtitle?: string; bgImage: string }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative h-[60vh] flex items-center overflow-hidden bg-primary">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={bgImage} 
          alt={title} 
          className="w-full h-full object-cover opacity-30 scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary"></div>
      </motion.div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center space-x-4 mb-8">
            <span className="w-12 h-0.5 bg-accent"></span>
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Harmostruct Company</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

// --- Pages ---

export const AboutPage = () => (
  <div className="bg-white">
    <PageHeader 
      title="Our Legacy" 
      subtitle="Building the foundation of modern infrastructure since 2011."
      bgImage="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000"
    />
    
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-surface">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                alt="Harmostruct corporate headquarters" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-10 w-20 h-20 bg-accent rounded-2xl rotate-12 -z-0"></div>
            
            <div className="absolute -bottom-6 left-10 bg-primary text-white p-10 rounded-3xl shadow-2xl border border-white/10">
              <div className="text-5xl font-display font-bold text-accent mb-1">15+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/60">Years of Innovation</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-4 mb-8">
              <span className="w-12 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-10 leading-tight">
              A Vision for <br />
              <span className="text-accent italic font-light">Sustainable Growth</span>
            </h2>
            <div className="space-y-8 text-gray-600 text-base leading-relaxed">
              <p>
                Founded in 2011, Harmostruct Company has grown from a specialized structural consultancy into a full-service engineering powerhouse. Our journey is defined by a relentless pursuit of technical perfection and a commitment to safety.
              </p>
              <p>
                We believe that every structure tells a story. Whether it's a soaring skyscraper, a critical bridge, or a complex industrial facility, we bring the same level of rigor and creativity to ensure it stands the test of time.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12 mt-16">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-accent">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-accent">Safety Record</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-16 !bg-white/80"
          >
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-10 shadow-xl">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-6">Our Mission</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              To provide innovative, safe, and sustainable engineering solutions that exceed client expectations and contribute to the development of resilient infrastructure globally.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-16 !bg-white/80"
          >
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-10 shadow-xl">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-6">Our Vision</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              To be the most trusted and preferred engineering partner, recognized for our technical excellence, integrity, and commitment to building a better, safer world.
            </p>
          </motion.div>
        </div>

        <div aria-labelledby="leadership-heading">
          <div className="text-center mb-24">
            <div className="inline-flex items-center space-x-4 mb-6">
              <span className="w-8 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Leadership</span>
              <span className="w-8 h-0.5 bg-accent"></span>
            </div>
            <h3 id="leadership-heading" className="text-4xl font-bold text-primary">The Minds Behind Harmostruct</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {TEAM.filter(m => m.isLeadership).map((member, i) => (
              <motion.div 
                key={member.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-[2rem] mb-8 aspect-[4/5] shadow-xl">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                    <div className="flex space-x-4 mb-4">
                      <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-accent transition-colors cursor-pointer">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-accent transition-colors cursor-pointer">
                        <Linkedin className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-primary mb-1">{member.name}</h4>
                <p className="text-accent font-bold uppercase tracking-widest text-[10px]">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const ServicesPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="bg-white">
    <PageHeader 
      title="Our Expertise" 
      subtitle="Specialized engineering solutions across multiple disciplines, delivered with precision."
      bgImage="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=2000"
    />
    
    <section className="py-32 bg-white" aria-labelledby="services-list-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services-list-heading" className="sr-only">Our Specialized Engineering Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {SERVICES.map((service, i) => {
            const Icon = { HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase }[service.icon] || Settings;
            return (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col bg-surface rounded-[2.5rem] overflow-hidden border border-primary/5 group hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-72 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                  <div className="absolute bottom-8 left-8 bg-accent text-white p-5 rounded-2xl shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-primary mb-6">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-10 flex-grow text-base">{service.description}</p>
                  <button 
                    onClick={() => setPage('quote')}
                    className="btn-primary w-full !py-4"
                  >
                    Request Consultation
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export const ProjectsPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Civil', 'Electrical', 'Mechanical', 'Design'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="bg-white">
      <PageHeader 
        title="Our Portfolio" 
        subtitle="Witness the engineering feats that define our legacy and shape the future of infrastructure."
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-12">
            <div className="max-w-xl text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-4 mb-8">
                <span className="w-12 h-0.5 bg-accent"></span>
                <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Case Studies</span>
              </div>
              <h2 className="text-4xl font-bold text-primary leading-tight">Delivering Impactful <br /><span className="text-accent italic font-light">Infrastructures</span></h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 bg-white p-3 rounded-[1.5rem] shadow-sm border border-primary/5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300",
                    filter === cat 
                      ? "bg-primary text-white shadow-xl shadow-primary/20" 
                      : "text-muted hover:bg-surface"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -15 }}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-primary/5 group cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 right-6">
                      <span className={cn(
                        "px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border border-white/20",
                        project.status === 'Completed' ? "bg-green-500/80 text-white" : "bg-accent/80 text-white"
                      )}>
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                      <p className="text-gray-200 text-sm leading-relaxed mb-6 line-clamp-4">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white">
                          <ArrowRight className="w-6 h-6" />
                        </div>
                        <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">View Details</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-10">
                    <div className="text-accent font-bold text-[10px] uppercase tracking-widest mb-3">{project.category}</div>
                    <h4 className="text-xl font-bold text-primary mb-4 group-hover:text-accent transition-colors duration-300">{project.title}</h4>
                    <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-2 transition-transform">
                      Case Study <ArrowRight className="ml-2 w-4 h-4 text-accent" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};

export const QuotePage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <PageHeader 
        title="Request a Quote" 
        subtitle="Tell us about your project and get a detailed technical proposal from our experts."
        bgImage="https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-32 bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white skew-x-12 translate-x-32 -z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-primary/5 max-w-5xl mx-auto"
          >
            {submitted ? (
              <div className="p-24 text-center">
                <div className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-10">
                  <Check className="w-12 h-12" />
                </div>
                <h2 className="text-4xl font-bold text-primary mb-6">Request Submitted!</h2>
                <p className="text-gray-600 text-lg mb-12 max-w-md mx-auto leading-relaxed">Thank you for reaching out. Our engineering team will review your requirements and respond within 48 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn-primary !px-12"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-2 bg-primary p-16 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                  <h3 className="text-2xl font-bold mb-8 relative z-10">Project Details</h3>
                  <p className="text-gray-300 mb-12 relative z-10 leading-relaxed text-sm">Fill out the form to receive a comprehensive technical proposal tailored to your specific engineering needs.</p>
                  
                  <div className="space-y-10 relative z-10">
                    <div className="flex items-center space-x-6">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <Phone className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Call Us</div>
                        <div className="font-bold">+234 803 456 7890</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <Mail className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Us</div>
                        <div className="font-bold">projects@harmostruct.com</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-3 p-12 md:p-16">
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Full Name</label>
                      <input type="text" required className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Company</label>
                      <input type="text" className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="Acme Corp" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Email Address</label>
                      <input type="email" required className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Phone Number</label>
                      <input type="tel" required className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="+234 ..." />
                    </div>
                    <div className="col-span-2 space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Service Category</label>
                      <select className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all appearance-none">
                        {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                      </select>
                    </div>
                    <div className="col-span-2 space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Project Description</label>
                      <textarea required rows={4} className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all resize-none" placeholder="Describe your project requirements in detail..."></textarea>
                    </div>
                    <div className="col-span-2 pt-6">
                      <button type="submit" className="btn-primary w-full !py-6 text-xl shadow-2xl shadow-accent/20">
                        Send Quote Request
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export const CareersPage = () => {
  const [applied, setApplied] = useState(false);

  return (
    <div className="bg-white">
      <PageHeader 
        title="Join the Team" 
        subtitle="Build your career with Africa's leading engineering firm and shape the future of infrastructure."
        bgImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <div className="inline-flex items-center space-x-4 mb-8">
              <span className="w-12 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Opportunities</span>
              <span className="w-12 h-0.5 bg-accent"></span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-primary leading-tight">Current <span className="text-accent italic font-light">Openings</span></h3>
          </div>

          <div className="grid grid-cols-1 gap-10 max-w-5xl mx-auto">
            {JOBS.map((job, i) => (
              <motion.div 
                key={job.id} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface p-10 rounded-[2.5rem] border border-primary/5 flex flex-col md:flex-row md:items-center justify-between hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="max-w-xl">
                  <h4 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors duration-300">{job.title}</h4>
                  <div className="flex flex-wrap gap-8 text-sm text-muted font-bold uppercase tracking-widest">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-3 text-accent" /> {job.location}</span>
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-3 text-accent" /> {job.type}</span>
                  </div>
                </div>
                <button 
                  onClick={() => window.scrollTo({ top: document.getElementById('apply-form')?.offsetTop! - 100, behavior: 'smooth' })}
                  className="mt-10 md:mt-0 btn-primary !px-10"
                >
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>

          <div id="apply-form" className="mt-40 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-primary text-white p-16 md:p-24 rounded-[4rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full -mr-48 -mt-48 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
              
              {applied ? (
                <div className="text-center relative z-10 py-12">
                  <div className="w-24 h-24 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-10">
                    <Check className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-bold mb-6">Application Received!</h3>
                  <p className="text-gray-300 text-lg mb-12 max-w-md mx-auto leading-relaxed">Thank you for your interest. Our HR team will review your profile and contact you if there's a match.</p>
                  <button onClick={() => setApplied(false)} className="text-accent font-bold border-b-2 border-accent pb-1 uppercase tracking-widest text-sm">Back to listings</button>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold mb-6">General Application</h3>
                    <p className="text-gray-300 text-base">Don't see a perfect fit? Send us your details anyway.</p>
                  </div>
                  <form onSubmit={(e) => { e.preventDefault(); setApplied(true); }} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                        <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white outline-none focus:border-accent transition-all duration-300" placeholder="John Doe" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Address</label>
                        <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white outline-none focus:border-accent transition-all duration-300" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Position of Interest</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white outline-none focus:border-accent transition-all duration-300 appearance-none cursor-pointer">
                        {JOBS.map(j => <option key={j.id} value={j.id} className="text-black">{j.title}</option>)}
                        <option value="other" className="text-black">Other / General</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Resume (PDF)</label>
                      <div className="relative">
                        <input type="file" className="hidden" id="cv-upload" />
                        <label htmlFor="cv-upload" className="w-full bg-white/5 border border-dashed border-white/20 rounded-2xl px-8 py-16 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-all duration-300 group">
                          <Upload className="w-12 h-12 mb-6 text-accent group-hover:scale-110 transition-transform duration-300" />
                          <span className="text-sm text-white/60 font-medium">Click to upload your CV (Max 5MB)</span>
                        </label>
                      </div>
                    </div>
                    <button type="submit" className="btn-primary w-full !py-6 text-xl shadow-2xl shadow-accent/20">
                      Submit Application
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ContactPage = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-white">
      <PageHeader 
        title="Get in Touch" 
        subtitle="We're here to answer your questions and discuss your next engineering breakthrough."
        bgImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
            <div className="lg:col-span-1">
              <div className="mb-16">
                <div className="inline-flex items-center space-x-4 mb-8">
                  <span className="w-12 h-0.5 bg-accent"></span>
                  <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Contact Info</span>
                </div>
                <h3 className="text-4xl font-bold text-primary mb-8 leading-tight">Let's Build <br /><span className="text-accent italic font-light">Something Great</span></h3>
                <p className="text-gray-600 text-base leading-relaxed">Our team of expert engineers is ready to provide the technical precision your project deserves.</p>
              </div>

              <div className="space-y-12">
                {[
                  { icon: MapPin, title: 'Head Office', content: '45 Adebayo St, Ado-Ekiti, Ekiti State, Nigeria' },
                  { icon: Phone, title: 'Phone', content: '+234 803 456 7890' },
                  { icon: Mail, title: 'Email', content: 'info@harmostruct.com' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-8 group">
                    <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-primary/5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <item.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-surface p-12 md:p-20 rounded-[3rem] border border-primary/5 shadow-2xl shadow-primary/5"
              >
                {sent ? (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-10">
                      <Send className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-bold text-primary mb-6">Message Sent!</h3>
                    <p className="text-gray-600 text-lg mb-12">Thank you for reaching out. We'll get back to you shortly.</p>
                    <button onClick={() => setSent(false)} className="btn-primary !px-12">Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Your Name</label>
                        <input type="text" required className="w-full px-8 py-5 rounded-2xl bg-white border border-transparent shadow-sm outline-none focus:border-accent transition-all duration-300" placeholder="John Doe" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Email Address</label>
                        <input type="email" required className="w-full px-8 py-5 rounded-2xl bg-white border border-transparent shadow-sm outline-none focus:border-accent transition-all duration-300" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Subject</label>
                      <input type="text" required className="w-full px-8 py-5 rounded-2xl bg-white border border-transparent shadow-sm outline-none focus:border-accent transition-all duration-300" placeholder="Project Inquiry" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Message</label>
                      <textarea required rows={6} className="w-full px-8 py-5 rounded-2xl bg-white border border-transparent shadow-sm outline-none focus:border-accent transition-all duration-300 resize-none" placeholder="Tell us more about your needs..."></textarea>
                    </div>
                    <button type="submit" className="btn-primary w-full !py-6 text-xl shadow-2xl shadow-accent/20 flex items-center justify-center">
                      Send Message <Send className="ml-4 w-6 h-6" />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[600px] w-full bg-surface relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted bg-surface">
          <div className="text-center z-10 bg-white/90 backdrop-blur-xl p-12 rounded-[3rem] shadow-2xl border border-primary/5 max-w-md mx-4">
            <div className="w-16 h-16 bg-accent text-white rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-accent/30 animate-bounce">
              <MapPin className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-2xl text-primary mb-4">Visit Our Office</h4>
            <p className="text-gray-600 mb-8 leading-relaxed">Experience our engineering excellence firsthand at our headquarters.</p>
            <div className="text-primary font-bold text-sm uppercase tracking-widest">45 Adebayo St, Ado-Ekiti</div>
          </div>
          <div className="absolute inset-0 grayscale contrast-125 opacity-40">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.123456789!2d5.2123456789!3d7.6123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzYnNDQuNCJOIDXCsDEyJzQ0LjQiRQ!5e0!3m2!1sen!2sng!4v1234567890" 
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};
