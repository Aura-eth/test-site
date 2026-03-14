"use client";

import { FadeInUp } from '@/components/fade-in-up';
import { ShineBorder } from '@/components/shine-border';
import { AnimatedGrid } from '@/components/animated-grid';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <>
      <style>{`
        .hexagon-overlay {
          background-image: 
            radial-gradient(circle at 25% 25%, rgba(37, 99, 235, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.05) 0%, transparent 50%),
            linear-gradient(90deg, transparent 24%, rgba(37, 99, 235, 0.1) 25%, rgba(37, 99, 235, 0.1) 26%, transparent 27%, transparent 74%, rgba(6, 182, 212, 0.1) 75%, rgba(6, 182, 212, 0.1) 76%, transparent 77%),
            linear-gradient(0deg, transparent 24%, rgba(37, 99, 235, 0.1) 25%, rgba(37, 99, 235, 0.1) 26%, transparent 27%, transparent 74%, rgba(6, 182, 212, 0.1) 75%, rgba(6, 182, 212, 0.1) 76%, transparent 77%);
          background-size: 120px 120px;
        }
        
        .circuit-lines::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            linear-gradient(90deg, transparent 0%, rgba(37, 99, 235, 0.2) 50%, transparent 100%),
            linear-gradient(0deg, transparent 0%, rgba(6, 182, 212, 0.2) 50%, transparent 100%);
          background-size: 200px 1px, 1px 200px;
          background-repeat: repeat;
          pointer-events: none;
          opacity: 0.3;
        }
        
        .progress-bar {
          width: 0%;
          height: 3px;
          background: linear-gradient(90deg, #2563eb, #06b6d4);
          transition: width 0.8s ease-in-out;
        }
        
        .service-card:hover {
          box-shadow: 0 0 30px rgba(37, 99, 235, 0.2);
          border-color: rgba(37, 99, 235, 0.6);
        }
        
        .testimonial-card:hover {
          box-shadow: 0 0 25px rgba(6, 182, 212, 0.15);
          transform: translateY(-2px);
        }
        
        @keyframes pulse-data {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        
        .data-point {
          animation: pulse-data 3s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero">
        <div 
          className="hero-bg" 
          style={{ 
            backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(https://source.unsplash.com/1920x1080/?modern%20laboratory%20equipment%20close%20up%20professional)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignItems: 'center',
            gap: '4rem'
          }}
        >
          <div className="hero-content">
            <FadeInUp delay={0}>
              <div className="hero-subtitle">PRECISION TESTING SOLUTIONS</div>
            </FadeInUp>
            <FadeInUp delay={150}>
              <h1 className="hero-title">Your Vision, Our Expertise</h1>
            </FadeInUp>
            <FadeInUp delay={300}>
              <p className="hero-desc">Professional testing solutions tailored to your unique requirements. From concept validation to quality assurance, we deliver results that matter.</p>
            </FadeInUp>
            <FadeInUp delay={450}>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary">Start Your Test</a>
                <a href="#services" className="btn-outline">View Services</a>
              </div>
            </FadeInUp>
          </div>
          <div className="relative" style={{ height: '500px', backgroundImage: 'url(https://source.unsplash.com/800x600/?digital%20testing%20interface%20screens%20technology)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '12px' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-400/20 rounded-xl"></div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stats-inner">
          <FadeInUp delay={0}>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Tests Completed</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={150}>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={300}>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={450}>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Enterprise Clients</div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">OUR SERVICES</div>
              <h2 className="section-title">Comprehensive Testing Solutions</h2>
              <p className="section-desc">From automated testing to manual quality assurance, we provide end-to-end solutions that ensure your products meet the highest standards.</p>
            </div>
          </FadeInUp>
          
          <div className="services-grid">
            <FadeInUp delay={0}>
              <div className="service-card">
                <h3>Quality Assurance Testing</h3>
                <div className="price">From $2,500</div>
                <p>Comprehensive QA testing to identify bugs, usability issues, and performance bottlenecks before your product reaches users.</p>
                <ul className="service-features">
                  <li>Manual & Automated Testing</li>
                  <li>Cross-Platform Compatibility</li>
                  <li>Performance Optimization</li>
                  <li>Detailed Reporting</li>
                </ul>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={150}>
              <div className="service-card">
                <h3>Security & Penetration Testing</h3>
                <div className="price">From $3,500</div>
                <p>Advanced security assessments to identify vulnerabilities and ensure your systems are protected against threats.</p>
                <ul className="service-features">
                  <li>Vulnerability Scanning</li>
                  <li>Penetration Testing</li>
                  <li>Security Compliance</li>
                  <li>Risk Assessment Reports</li>
                </ul>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={300}>
              <div className="service-card">
                <h3>Performance & Load Testing</h3>
                <div className="price">From $2,000</div>
                <p>Stress test your applications under real-world conditions to ensure optimal performance at scale.</p>
                <ul className="service-features">
                  <li>Load & Stress Testing</li>
                  <li>Performance Monitoring</li>
                  <li>Scalability Analysis</li>
                  <li>Optimization Recommendations</li>
                </ul>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* About/Experience Section */}
      <section id="about" className="section section-alt relative overflow-hidden">
        <AnimatedGrid 
          numSquares={30} 
          maxOpacity={0.1} 
          duration={3000} 
          color="#2563eb" 
          className="absolute inset-0" 
        />
        <div 
          className="absolute inset-0 hexagon-overlay"
          style={{ 
            backgroundImage: 'linear-gradient(to bottom, rgba(248, 250, 252, 0.9), rgba(248, 250, 252, 0.95)), url(https://source.unsplash.com/1920x1080/?precision%20measurement%20tools%20scientific%20workspace)' 
          }}
        ></div>
        <div className="section-inner relative">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">OUR METHODOLOGY</div>
              <h2 className="section-title">Precision Through Experience</h2>
              <p className="section-desc">We specialize in comprehensive testing methodologies that ensure your projects meet the highest standards. Our systematic approach combines industry best practices with innovative solutions.</p>
            </div>
          </FadeInUp>
          
          <div className="experience-grid">
            <FadeInUp delay={0}>
              <div className="experience-step">
                <div className="experience-number">01</div>
                <h3 className="experience-title">Discovery & Analysis</h3>
                <p className="experience-desc">We begin by understanding your specific requirements, objectives, and constraints to develop a tailored testing strategy.</p>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={150}>
              <div className="experience-step">
                <div className="experience-number">02</div>
                <h3 className="experience-title">Test Planning & Design</h3>
                <p className="experience-desc">Our team creates comprehensive test plans with detailed scenarios, success criteria, and validation protocols.</p>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={300}>
              <div className="experience-step">
                <div className="experience-number">03</div>
                <h3 className="experience-title">Execution & Monitoring</h3>
                <p className="experience-desc">We execute tests with precision, monitoring results in real-time and adjusting approaches as needed for optimal outcomes.</p>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={450}>
              <div className="experience-step">
                <div className="experience-number">04</div>
                <h3 className="experience-title">Analysis & Reporting</h3>
                <p className="experience-desc">Detailed analysis of results with actionable insights, recommendations, and comprehensive documentation for stakeholders.</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">CLIENT SUCCESS STORIES</div>
              <h2 className="section-title">Trusted by Industry Leaders</h2>
              <p className="section-desc">Our clients rely on our expertise to deliver critical testing solutions that drive their success.</p>
            </div>
          </FadeInUp>
          
          <div className="testimonials-grid">
            <FadeInUp delay={0}>
              <div className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <blockquote className="testimonial-text">
                  "TestLab Pro's comprehensive testing approach helped us identify critical issues before launch. Their attention to detail and systematic methodology is unmatched."
                </blockquote>
                <div className="testimonial-author">
                  <strong>Sarah Chen</strong><br />
                  <span className="text-muted">CTO, TechFlow Solutions</span>
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={150}>
              <div className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <blockquote className="testimonial-text">
                  "The security testing they provided was thorough and revealed vulnerabilities we never would have found ourselves. Truly professional service."
                </blockquote>
                <div className="testimonial-author">
                  <strong>Marcus Rodriguez</strong><br />
                  <span className="text-muted">Security Director, DataGuard Inc</span>
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={300}>
              <div className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <blockquote className="testimonial-text">
                  "Their performance testing helped us optimize our application for thousands of concurrent users. The results exceeded our expectations."
                </blockquote>
                <div className="testimonial-author">
                  <strong>Emily Watson</strong><br />
                  <span className="text-muted">Product Manager, ScaleUp Labs</span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section relative circuit-lines">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <ShineBorder
              borderRadius={16}
              borderWidth={2}
              duration={3000}
              color={["#2563eb", "#06b6d4"]}
              className="p-12 text-center"
            >
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Ready to Ensure Quality?</h2>
              <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">Join hundreds of companies who trust TestLab Pro for their critical testing needs. Let's discuss how we can help ensure your success.</p>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary">Start Your Test</a>
                <a href="#services" className="btn-outline">View All Services</a>
              </div>
            </ShineBorder>
          </FadeInUp>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header">
              <div className="section-label">GET IN TOUCH</div>
              <h2 className="section-title">Ready to Begin Testing?</h2>
              <p className="section-desc">Get in touch to discuss your specific requirements and discover how we can help ensure your success.</p>
            </div>
          </FadeInUp>
          
          <div className="contact-section">
            <FadeInUp delay={0}>
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-label">Phone</div>
                  <p><a href="tel:+18008378776">1-800-TEST-PRO</a></p>
                </div>
                
                <div className="contact-item">
                  <div className="contact-label">Email</div>
                  <p><a href="mailto:info@testlabpro.com">info@testlabpro.com</a></p>
                </div>
                
                <div className="contact-item">
                  <div className="contact-label">Address</div>
                  <p>123 Innovation Drive<br />Tech Valley, CA 94025</p>
                </div>
                
                <div className="contact-item">
                  <div className="contact-label">Business Hours</div>
                  <p>Monday - Friday: 8:00 AM - 6:00 PM PST<br />Weekend Support Available</p>
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={150}>
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" name="name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" name="email" required />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="service">Service Interest</label>
                  <select id="service" name="service">
                    <option value="">Select a service...</option>
                    <option value="qa">Quality Assurance Testing</option>
                    <option value="security">Security & Penetration Testing</option>
                    <option value="performance">Performance & Load Testing</option>
                    <option value="consultation">Consultation</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Project Details</label>
                  <textarea id="message" name="message" rows={5} placeholder="Tell us about your testing requirements..."></textarea>
                </div>
                
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}