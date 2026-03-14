"use client";

import { Inter, Space_Grotesk } from 'next/font/google';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <html lang="en">
      <body className={cn(inter.variable, spaceGrotesk.variable, inter.className)}>
        <nav className={cn("nav", scrolled && "nav-scrolled")}>
          <div className="nav-inner">
            <div className="nav-logo">
              TestLab Pro
            </div>
            
            <div className="nav-links">
              <a href="#services" onClick={handleNavClick}>Services</a>
              <a href="#about" onClick={handleNavClick}>About</a>
              <a href="#testimonials" onClick={handleNavClick}>Testimonials</a>
              <a href="#contact" onClick={handleNavClick}>Contact</a>
            </div>

            <div className="nav-cta">
              <a href="#contact" className="btn-primary btn-sm">Start Testing</a>
            </div>

            <button 
              className={cn("hamburger", menuOpen && "active")}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

          <div className={cn("mobile-nav-overlay", menuOpen && "open")}>
            <div className="mobile-nav-links">
              <a href="#services" onClick={handleNavClick}>Services</a>
              <a href="#about" onClick={handleNavClick}>About</a>
              <a href="#testimonials" onClick={handleNavClick}>Testimonials</a>
              <a href="#contact" onClick={handleNavClick}>Contact</a>
              <a href="#contact" className="btn-primary" onClick={handleNavClick}>Start Testing</a>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand">
                <h3>TestLab Pro</h3>
                <p>Professional testing solutions tailored to your unique requirements. From concept validation to quality assurance, we deliver results that matter.</p>
              </div>
              
              <div className="footer-col">
                <h4>Services</h4>
                <ul>
                  <li><a href="#services">Quality Assurance</a></li>
                  <li><a href="#services">Performance Testing</a></li>
                  <li><a href="#services">Security Testing</a></li>
                  <li><a href="#services">Automation</a></li>
                </ul>
              </div>
              
              <div className="footer-col">
                <h4>Contact</h4>
                <ul>
                  <li>1-800-TEST-PRO</li>
                  <li>info@testlabpro.com</li>
                  <li>123 Innovation Drive</li>
                  <li>Tech Valley, CA 94025</li>
                </ul>
              </div>
            </div>
            
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} TestLab Pro. All rights reserved.</p>
              <div className="footer-socials">
                <a href="#" aria-label="LinkedIn">LinkedIn</a>
                <a href="#" aria-label="Twitter">Twitter</a>
                <a href="#" aria-label="GitHub">GitHub</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}