import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, 
  ChevronRight, HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase,
  Users, Target, Award, CheckCircle2, ArrowRight, Star, Filter, Plus,
  LayoutDashboard, FolderKanban, UserCircle, FileText, Bell, LogOut,
  TrendingUp, Clock, FileCheck, Download, Upload, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { cn } from './utils';
import { SERVICES, PROJECTS, TEAM, JOBS } from './constants';
import { Page, AdminPage, Service, Project } from './types';

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Projects', value: 'projects' },
    { label: 'Careers', value: 'careers' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled 
        ? "bg-white/90 backdrop-blur-xl shadow-2xl py-2 border-b border-gray-100" 
        : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center cursor-pointer group" 
            onClick={() => setPage('home')}
          >
            <div className="bg-primary p-2 rounded-xl mr-3 shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform duration-500">
              <HardHat className="text-accent w-5 h-5" />
            </div>
            <div>
              <span className={cn(
                "text-xl font-display font-bold block leading-none transition-colors duration-500 tracking-tighter", 
                isScrolled ? "text-primary" : "text-primary"
              )}>HARMOSTRUCT</span>
              <span className={cn(
                "text-[8px] uppercase tracking-[0.3em] font-bold transition-colors duration-500", 
                isScrolled ? "text-accent" : "text-accent"
              )}>COMPANY</span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, i) => (
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={link.value}
                onClick={() => setPage(link.value)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all relative group",
                  currentPage === link.value 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : (isScrolled ? "text-primary hover:bg-primary/5" : "text-primary hover:bg-primary/5")
                )}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage('quote')}
              className="ml-4 btn-primary !py-2 !px-5 text-[11px] uppercase tracking-widest"
            >
              Request Quote
            </motion.button>
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setPage('admin')}
              className={cn(
                "ml-2 p-2 rounded-xl transition-all hover:scale-110",
                isScrolled ? "text-primary hover:bg-primary/5" : "text-primary hover:bg-primary/5"
              )}
              aria-label="Admin Dashboard"
            >
              <UserCircle className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-3">
            <button 
              onClick={() => setPage('admin')}
              aria-label="Admin Dashboard"
              className="text-primary p-2 hover:bg-primary/5 rounded-xl transition-colors"
            >
              <UserCircle className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="text-primary p-2 hover:bg-primary/5 rounded-xl transition-colors"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => { setPage(link.value); setMobileMenuOpen(false); }}
                  className={cn(
                    "block w-full text-left px-4 py-4 text-lg font-bold rounded-xl transition-all",
                    currentPage === link.value ? "bg-primary text-white" : "text-primary hover:bg-primary/5"
                  )}
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => { setPage('quote'); setMobileMenuOpen(false); }}
                className="w-full btn-primary mt-4"
              >
                Request Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-primary text-white pt-32 pb-12 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-[120px]"></div>
      <div className="absolute -top-48 -left-48 w-96 h-96 bg-primary-light/20 rounded-full blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Company Info */}
          <div className="space-y-10">
            <div className="flex items-center group cursor-pointer" onClick={() => setPage('home')}>
              <div className="bg-accent p-2.5 rounded-2xl mr-4 shadow-xl shadow-accent/20 group-hover:rotate-12 transition-transform duration-500">
                <HardHat className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-display font-bold block leading-none tracking-tighter">HARMOSTRUCT</span>
                <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-accent">COMPANY</span>
              </div>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              Pioneering the future of infrastructure with precision engineering and sustainable practices. Delivering excellence across Africa since 2011.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Instagram, label: 'Instagram' }
              ].map(({ Icon, label }, i) => (
                <motion.a 
                  whileHover={{ y: -5, backgroundColor: 'rgba(180, 83, 9, 1)' }}
                  key={i} 
                  href="#" 
                  className="bg-white/5 p-3.5 rounded-2xl hover:bg-accent transition-all duration-300 border border-white/5 group"
                >
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-display font-bold mb-10 flex items-center gap-3">
              Quick Links
              <span className="w-8 h-px bg-accent"></span>
            </h3>
            <ul className="space-y-5 text-xs">
              {['Home', 'About', 'Services', 'Projects', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => setPage(item.toLowerCase() as Page)}
                    className="text-gray-400 hover:text-accent transition-all flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3 scale-0 group-hover:scale-100 transition-transform"></span>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-display font-bold mb-10 flex items-center gap-3">
              Our Expertise
              <span className="w-8 h-px bg-accent"></span>
            </h3>
            <ul className="space-y-5 text-xs">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button 
                    onClick={() => setPage('services')}
                    className="text-gray-400 hover:text-accent transition-all flex items-center text-left group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3 scale-0 group-hover:scale-100 transition-transform"></span>
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-display font-bold mb-10 flex items-center gap-3">
              Get In Touch
              <span className="w-8 h-px bg-accent"></span>
            </h3>
            <ul className="space-y-8 text-xs">
              <li className="flex items-start group">
                <div className="bg-white/5 p-3 rounded-2xl mr-5 group-hover:bg-accent/10 transition-colors border border-white/5">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <span className="text-gray-400 leading-relaxed">45 Adebayo St, Ado-Ekiti, Nigeria</span>
              </li>
              <li className="flex items-center group">
                <div className="bg-white/5 p-3 rounded-2xl mr-5 group-hover:bg-accent/10 transition-colors border border-white/5">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <a href="tel:+234800427667" className="text-gray-400 hover:text-accent transition-colors font-bold">+234 800 HARMOSTRUCT</a>
              </li>
              <li className="flex items-center group">
                <div className="bg-white/5 p-3 rounded-2xl mr-5 group-hover:bg-accent/10 transition-colors border border-white/5">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <a href="mailto:info@harmostruct.com" className="text-gray-400 hover:text-accent transition-colors font-bold">info@harmostruct.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] font-bold">
            © {new Date().getFullYear()} Harmostruct Company. Built for Excellence.
          </p>
          <div className="flex space-x-10 text-[10px] uppercase tracking-[0.2em] font-bold">
            <a href="#" className="text-gray-500 hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-accent transition-colors">Terms of Service</a>
            <a href="/sitemap.xml" className="text-gray-500 hover:text-accent transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

import { 
  HomePage, AboutPage, ServicesPage, ProjectsPage, QuotePage, CareersPage, ContactPage 
} from './pages/PublicPages';
import { AdminDashboard } from './pages/AdminDashboard';

// --- Main App Component ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  if (page === 'admin') {
    return <AdminDashboard setMainPage={setPage} />;
  }

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage setPage={setPage} />;
      case 'projects': return <ProjectsPage />;
      case 'quote': return <QuotePage />;
      case 'careers': return <CareersPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] bg-orange-500 text-white px-4 py-2 rounded-lg font-bold"
      >
        Skip to main content
      </a>
      <Navbar currentPage={page} setPage={setPage} />
      <main className="flex-grow" id="main-content">
        {renderPage()}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
