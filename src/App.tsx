/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Users, 
  Star, 
  Target, 
  ClipboardList, 
  FileText, 
  GraduationCap, 
  CheckCircle2, 
  Mail, 
  Calendar,
  Menu,
  X,
  ArrowRight,
  Instagram,
  Facebook,
  Linkedin,
  Quote
} from "lucide-react";
import { useState, useEffect } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Acceptances", href: "#acceptances" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
      {/* 1. STICKY HEADER / NAVBAR */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="text-2xl font-extrabold tracking-tight flex items-center">
            <span className="text-dark-muted">College</span>
            <span className="text-primary">Peak</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-dark-muted hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://calendly.com/collegepeak/free-guideline-session" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2.5"
            >
              Book a Free Meeting
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-dark-muted p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t md:hidden p-6 flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium text-dark-muted"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://calendly.com/collegepeak/free-guideline-session" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2.5"
            >
              Book a Free Meeting
            </a>
          </motion.div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-bg to-white" />
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl transform translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-primary/5 rounded-full blur-3xl transform -translate-x-1/4 translate-y-1/4" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>Bangladesh's #1 Admission Cohort</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-dark leading-[1.1] mb-6 tracking-tight"
          >
            Your Dream US University.<br />
            <span className="text-primary">Full Scholarship.</span><br />
            We'll Get You There.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg md:text-xl text-dark-muted max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Bangladesh's most trusted US undergraduate admission cohort — guiding students from zero to acceptance at top American universities.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16"
          >
            <a href="#services" className="btn-primary w-full sm:w-auto flex items-center justify-center">
              Explore Our Programs <ArrowRight className="ml-2" size={18} />
            </a>
            <a href="https://calendly.com/collegepeak/free-guideline-session" target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto">
              Book a Free Consultation
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[
              { label: "50+ Students Accepted", icon: <CheckCircle2 className="text-primary" /> },
              { label: "Top 100 US Universities", icon: <CheckCircle2 className="text-primary" /> },
              { label: "Merit Scholarships Won", icon: <CheckCircle2 className="text-primary" /> },
            ].map((badge, i) => (
              <div key={i} className="flex items-center justify-center space-x-3 bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-primary/10 shadow-sm">
                {badge.icon}
                <span className="font-semibold text-dark-muted">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 {...fadeIn} className="text-3xl md:text-5xl font-extrabold mb-4">
              Comprehensive US Admission Support
            </motion.h2>
            <motion.p {...fadeIn} className="text-lg text-dark-muted max-w-2xl mx-auto">
              We guide you through every step of your journey to studying in the United States.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Regular Cohort */}
            <motion.div 
              {...fadeIn}
              whileHover={{ y: -10 }}
              className="relative bg-white p-8 md:p-12 rounded-3xl border-t-4 border-primary card-shadow overflow-hidden group"
            >
              <div className="absolute top-6 right-6 bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold">
                Most Popular
              </div>
              <div className="w-16 h-16 bg-primary-bg rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Users size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-dark">Regular Cohort</h3>
              <p className="text-dark-muted mb-8 leading-relaxed">
                Perfect for students who want structured guidance and a supportive community to navigate the complex US application process.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Group mentorship sessions",
                  "Personal statement & essay support",
                  "Strategic college matching",
                  "Financial aid & CSS Profile help",
                  "Visa interview preparation"
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-1" size={18} />
                    <span className="text-dark-muted">{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="https://www.collegepeak.co/services/cp-mentorship-program" 
                className="btn-outline w-full flex items-center justify-center group-hover:bg-primary group-hover:text-white"
              >
                Learn More <ArrowRight className="ml-2" size={18} />
              </a>
            </motion.div>

            {/* Premium Cohort */}
            <motion.div 
              {...fadeIn}
              whileHover={{ y: -10 }}
              className="relative bg-white p-8 md:p-12 rounded-3xl border-t-4 border-primary card-shadow overflow-hidden group"
            >
              <div className="absolute top-6 right-6 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg shadow-primary/20">
                Best Results
              </div>
              <div className="w-16 h-16 bg-primary-bg rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Star size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-dark">Premium Cohort</h3>
              <p className="text-dark-muted mb-8 leading-relaxed">
                An elite, white-glove service designed for high-achievers aiming for Ivy League and top-tier research universities.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Everything in Regular Cohort",
                  "1-on-1 specialist mentors",
                  "Research paper development",
                  "Internship placement support",
                  "Personal branding & portfolio",
                  "Competition & Olympiad coaching"
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-1" size={18} />
                    <span className="text-dark-muted">{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="https://www.collegepeak.co/services/cp-mentorship-program" 
                className="btn-primary w-full flex items-center justify-center"
              >
                Learn More <ArrowRight className="ml-2" size={18} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="section-padding bg-primary-bg/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 {...fadeIn} className="text-3xl md:text-5xl font-extrabold mb-4">
              How CollegePeak Works
            </motion.h2>
            <motion.p {...fadeIn} className="text-lg text-dark-muted">
              Your step-by-step roadmap to a world-class education.
            </motion.p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-primary/20 -z-10" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { 
                  title: "Apply & Join a Cohort", 
                  desc: "Fill out the form and get matched to the right program for your goals.",
                  icon: <Target size={24} />,
                  step: "01"
                },
                { 
                  title: "Build Your Profile", 
                  desc: "Strengthen ECAs, essays, and academics with expert mentor guidance.",
                  icon: <ClipboardList size={24} />,
                  step: "02"
                },
                { 
                  title: "Apply to Universities", 
                  desc: "Submit polished applications with full support from our mentors.",
                  icon: <FileText size={24} />,
                  step: "03"
                },
                { 
                  title: "Get Accepted + Funded", 
                  desc: "Celebrate your offer and a scholarship package that makes it possible.",
                  icon: <GraduationCap size={24} />,
                  step: "04"
                },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  {...fadeIn}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="relative mb-8">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-primary-bg group-hover:border-primary transition-colors duration-500">
                      <div className="text-primary">
                        {item.icon}
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-dark">{item.title}</h3>
                  <p className="text-dark-muted leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. COLLEGE ACCEPTANCES SECTION */}
      <section id="acceptances" className="section-padding bg-primary-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 {...fadeIn} className="text-3xl md:text-5xl font-extrabold mb-4">
              College Acceptances
            </motion.h2>
            <motion.p {...fadeIn} className="text-lg text-dark-muted max-w-2xl mx-auto">
              We have established relationships with top universities across the United States.
            </motion.p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="flex flex-wrap justify-center gap-4 md:gap-6"
          >
            {[
              "University of Rochester", "Purdue University", "University of Minnesota", 
              "Ohio State University", "University of Arizona", "University of Utah", 
              "University of Alabama", "Auburn University", "University of South Florida", 
              "Arizona State University", "Michigan State", "Penn State", "Texas A&M"
            ].map((uni, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                className="bg-white px-6 py-3 rounded-xl font-semibold text-dark-muted shadow-sm border border-primary/5 hover:border-primary/20 hover:text-primary hover:shadow-md transition-all duration-300 cursor-default"
              >
                {uni}
              </motion.div>
            ))}
            <div className="bg-primary/10 px-6 py-3 rounded-xl font-bold text-primary border border-primary/20">
              & many more
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section id="testimonials" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 {...fadeIn} className="text-3xl md:text-5xl font-extrabold mb-4">
              What Our Students Say
            </motion.h2>
            <motion.p {...fadeIn} className="text-lg text-dark-muted">
              Hear from students who achieved their dreams with our guidance.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "CollegePeak completely changed my future. I got into Purdue with a $24,000/year scholarship. I had no idea where to start before joining.",
                author: "Rahul I.",
                location: "Dhaka",
                uni: "Purdue University"
              },
              {
                text: "The premium cohort was worth every penny. My mentor helped me build a research paper and get into University of Rochester.",
                author: "Nadia H.",
                location: "Chittagong",
                uni: "University of Rochester"
              },
              {
                text: "From essays to visa prep, they handled everything. I'm now at Arizona State on a merit scholarship.",
                author: "Tanvir A.",
                location: "Sylhet",
                uni: "Arizona State University"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i} 
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl card-shadow border border-primary/5 relative"
              >
                <div className="text-primary/20 absolute top-6 right-8">
                  <Quote size={48} fill="currentColor" />
                </div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-dark-muted italic mb-8 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-bg rounded-full flex items-center justify-center text-primary font-bold">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">{testimonial.author}</h4>
                    <p className="text-xs text-gray-muted">{testimonial.location} • {testimonial.uni}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT / CTA SECTION */}
      <section id="contact" className="section-padding bg-primary text-white overflow-hidden relative">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            {...fadeIn}
            className="text-3xl md:text-5xl font-extrabold mb-6"
          >
            Ready to Start Your US Journey?
          </motion.h2>
          <motion.p 
            {...fadeIn}
            className="text-xl text-primary-lighter mb-12"
          >
            Join hundreds of Bangladeshi students who made it to their dream universities.
          </motion.p>
          
          <motion.div 
            {...fadeIn}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12"
          >
            <a 
              href="https://calendly.com/collegepeak/free-guideline-session" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-bg transition-colors shadow-xl flex items-center"
            >
              <Calendar className="mr-2" size={20} /> Book a Free Meeting
            </a>
            <a 
              href="mailto:contact@collegepeak.co" 
              className="bg-primary-hover text-white border-2 border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center"
            >
              <Mail className="mr-2" size={20} /> Email Us
            </a>
          </motion.div>

          <motion.div {...fadeIn} className="text-primary-lighter font-medium">
            Questions? Reach out at <span className="text-white font-bold underline">contact@collegepeak.co</span>
          </motion.div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-white pt-20 pb-10 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <a href="#home" className="text-2xl font-extrabold tracking-tight flex items-center mb-6">
                <span className="text-dark-muted">College</span>
                <span className="text-primary">Peak</span>
              </a>
              <p className="text-dark-muted mb-8 leading-relaxed">
                Bangladesh's #1 US Admission Cohort. We turn dreams into acceptances.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-primary-bg text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-primary-bg text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-primary-bg text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-dark mb-6">Services</h4>
              <ul className="space-y-4">
                <li><a href="#services" className="text-dark-muted hover:text-primary transition-colors">Regular Cohort</a></li>
                <li><a href="#services" className="text-dark-muted hover:text-primary transition-colors">Premium Cohort</a></li>
                <li><a href="#" className="text-dark-muted hover:text-primary transition-colors">Mentorship Program</a></li>
                <li><a href="#" className="text-dark-muted hover:text-primary transition-colors">Visa Guidance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-dark mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#acceptances" className="text-dark-muted hover:text-primary transition-colors">Acceptances</a></li>
                <li><a href="#how-it-works" className="text-dark-muted hover:text-primary transition-colors">How It Works</a></li>
                <li><a href="#testimonials" className="text-dark-muted hover:text-primary transition-colors">Testimonials</a></li>
                <li><a href="#" className="text-dark-muted hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-dark mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3 text-dark-muted">
                  <Mail size={18} className="text-primary" />
                  <span>contact@collegepeak.co</span>
                </li>
                <li className="flex items-center space-x-3 text-dark-muted">
                  <Calendar size={18} className="text-primary" />
                  <span>Available Mon-Fri</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-muted">
              © 2025 CollegePeak. All rights reserved.
            </p>
            <div className="flex space-x-8 text-sm text-gray-muted">
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
