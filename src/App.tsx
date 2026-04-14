/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, CheckCircle, Users, Award, Globe, 
  ShoppingCart, Briefcase, Truck, MessageSquare, Settings, Building,
  ShieldCheck, Zap, UserCheck, BarChart,
  Phone, Mail, MapPin, Clock,
  Linkedin, Twitter, Facebook, MessageCircle,
  ChevronRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Clients', href: '#clients' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy border-b border-gold/30 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-xl font-extrabold tracking-tighter text-gold uppercase">
          AAS Ghana Limited
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[13px] font-medium uppercase tracking-[0.5px] text-white/80 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn-gold">Free Consultation</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gold" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy border-t border-gold/20 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 font-medium uppercase text-xs tracking-wider hover:text-gold"
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="btn-gold text-center">Free Consultation</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6">
            Ghana's Trusted Partner in <span className="text-gold">Project Solutions.</span>
          </h1>
          <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-xl">
            Delivering excellence across Ghana and West Africa with local expertise and international standards since 2012.
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <a href="#services" className="btn-gold">Explore Services</a>
            <a href="#contact" className="btn-outline">Contact Us</a>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
            {[
              "ISO 9001:2015", "Ghana-Based", "50+ Top Clients", "Global Supply"
            ].map((badge, i) => (
              <div key={i} className="text-[10px] font-bold uppercase tracking-[2px] text-white/60 flex items-center gap-2">
                <div className="w-1 h-1 bg-gold"></div>
                {badge}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="hidden lg:flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex-1 bg-gold text-navy p-6 rounded-[2px] text-center">
              <span className="block text-4xl font-extrabold">12+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="flex-1 bg-gold text-navy p-6 rounded-[2px] text-center">
              <span className="block text-4xl font-extrabold">100%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Safety Record</span>
            </div>
          </div>
          <div className="geometric-card accent-border">
            <p className="text-sm italic text-white/70">"AAS Ghana delivered beyond expectations — on time and within budget."</p>
            <div className="mt-4 font-bold text-xs uppercase tracking-wider text-gold">— K. Mensah, CEO</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-gold font-bold uppercase tracking-[2px] text-xs mb-4">About AAS Ghana</h2>
          <h3 className="text-3xl font-extrabold mb-6">Commitment to Quality, Driven by Results</h3>
          <p className="text-white/70 text-base mb-6 leading-relaxed">
            AAS Ghana Limited is a premier results-driven firm dedicated to providing high-quality professional services. We bridge the gap between local expertise and international standards.
          </p>
          <blockquote className="border-l-2 border-gold pl-6 italic text-lg text-white/90 font-medium">
            "Our mission is to empower Ghanaian businesses through innovative solutions and unwavering integrity."
          </blockquote>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { stat: "10+", label: "Years" },
            { stat: "50+", label: "Clients" },
            { stat: "100%", label: "Success" },
            { stat: "24/7", label: "Support" },
          ].map((card, i) => (
            <div key={i} className="bg-gold text-navy p-6 rounded-[2px] text-center">
              <div className="text-3xl font-extrabold mb-1">{card.stat}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider">{card.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { name: "Procurement", desc: "Global sourcing and technical supply chain management." },
    { name: "Project Mgmt", desc: "End-to-end delivery of infrastructure projects." },
    { name: "Logistics", desc: "Seamless movement of goods across West Africa." },
    { name: "Engineering", desc: "High-standard technical and structural support." },
    { name: "Consulting", desc: "Strategic business advisory for regional growth." },
    { name: "Facilities", desc: "Integrated management for commercial assets." },
  ];

  return (
    <section id="services" className="section-padding bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-gold font-bold uppercase tracking-[2px] text-xs mb-4">What We Do</h2>
          <h3 className="text-3xl font-extrabold">Our Expertise</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              className="geometric-card accent-border group cursor-pointer"
            >
              <h4 className="text-lg font-bold mb-2 group-hover:text-gold transition-colors">{service.name}</h4>
              <p className="text-white/60 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section id="why-us" className="section-padding">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-gold font-bold uppercase tracking-[2px] text-xs mb-4">Why Choose Us</h2>
          <h3 className="text-3xl font-extrabold mb-8">The AAS Ghana Advantage</h3>
          <ul className="space-y-6">
            {[
              "Local Knowledge, Global Standards",
              "Proven Track Record in Accra & Beyond",
              "Dedicated 24/7 Account Management",
              "End-to-End Project Delivery"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-white/80">
                <div className="w-5 h-5 bg-gold text-navy flex items-center justify-center rounded-full text-[10px] font-bold">✓</div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 p-8 rounded-[2px] border border-white/10">
          <div className="space-y-4">
            <div className="h-2 bg-gold w-1/4"></div>
            <h4 className="text-2xl font-bold">Delivering Excellence Since 2012</h4>
            <p className="text-white/60">We bridge the gap between local expertise and international standards to deliver exceptional value to our partners across the West African sub-region.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Clients = () => {
  return (
    <section id="clients" className="section-padding bg-white/5">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-gold font-bold uppercase tracking-[2px] text-xs mb-4">Trusted By</h2>
        <h3 className="text-3xl font-extrabold mb-12">Our Partners</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {["Mining Co", "Oil & Gas", "Gov Dept", "Bank Intl", "AgriCorp", "Power G"].map((name, i) => (
            <div key={i} className="bg-white/10 h-20 flex items-center justify-center rounded-[2px] border border-white/5 hover:bg-white/20 transition-all">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTABanner = () => {
  return (
    <section className="bg-gold py-16 px-6 text-center text-navy">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 uppercase tracking-tighter">Ready to Work With Ghana's Best?</h2>
        <p className="text-lg font-medium mb-8 opacity-80">Let's discuss your project. No obligation, just results.</p>
        <a href="#contact" className="bg-navy text-white px-10 py-4 rounded-[2px] font-bold text-xs uppercase tracking-widest hover:bg-navy/90 transition-all">Start a Conversation</a>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-16">
        <div>
          <h2 className="text-gold font-bold uppercase tracking-[2px] text-xs mb-4">Contact Us</h2>
          <h3 className="text-3xl font-extrabold mb-8">Get in Touch</h3>
          
          <div className="space-y-6 mb-12">
            {[
              { icon: <MapPin size={20} />, label: "Office", val: "123 Independence Avenue, Accra" },
              { icon: <Phone size={20} />, label: "Phone", val: "+233 30 222 4444" },
              { icon: <Mail size={20} />, label: "Email", val: "info@aasghana.com" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="text-gold mt-1">{item.icon}</div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/40">{item.label}</div>
                  <div className="text-white/90 font-medium">{item.val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-48 bg-white/5 rounded-[2px] border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="text-gold mx-auto mb-2 opacity-50" size={24} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Map — Accra, Ghana</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2px] shadow-2xl">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-navy">
              <CheckCircle size={48} className="text-green-500" />
              <h4 className="text-2xl font-bold">Inquiry Received</h4>
              <p className="text-gray-600">Our team will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-navy text-xl font-bold mb-6 uppercase tracking-tight">Start a Conversation</h3>
              <input 
                required 
                type="text" 
                placeholder="Your Name" 
                className="input-field"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
              <input 
                required 
                type="email" 
                placeholder="Business Email" 
                className="input-field"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
              <textarea 
                required 
                rows={4} 
                placeholder="Project Details" 
                className="input-field resize-none"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              ></textarea>
              <button type="submit" className="w-full bg-navy text-white py-4 rounded-[2px] font-bold text-xs uppercase tracking-widest hover:bg-navy/90 transition-all">Submit Inquiry</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#040e1f] py-8 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[11px] font-medium text-white/40 uppercase tracking-wider">
          © 2025 AAS Ghana Limited. All Rights Reserved.
        </div>
        <div className="text-[11px] font-medium text-white/40 uppercase tracking-wider flex gap-6">
          <span>Accra, Ghana</span>
          <span>+233 30 222 4444</span>
          <span>info@aasghana.com</span>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/233000000000" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-10 right-10 z-50 bg-[#25D366] w-14 h-14 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-110 transition-transform"
    >
      <MessageCircle size={24} fill="white" className="text-white" />
    </a>
  );
};

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Clients />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
