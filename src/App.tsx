import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, MapPin, ChevronRight } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 border-t-4 border-t-accent">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-xl font-semibold tracking-tight text-primary">
            Enrique Zobel Foundation
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-light">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#programs" className="hover:text-primary transition-colors">Programs</a>
            <a href="#impact" className="hover:text-primary transition-colors">Impact</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            <a 
              href="#contact" 
              className="px-5 py-2.5 bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors"
            >
              Partner With Us
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=2069&auto=format&fit=crop" 
            alt="Traditional Red and Brown Textile" 
            className="w-full h-full object-cover opacity-70 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5F0]/40 via-white/95 to-white"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-primary leading-[1.1] tracking-tight mb-6">
              Advancing Legacy Through <br className="hidden md:block" />
              <span className="italic text-secondary">Purposeful Impact</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg md:text-xl text-ink-light max-w-2xl mx-auto leading-relaxed mb-10">
              The Enrique Zobel Foundation partners with visionary institutions to foster sustainable development, education, and environmental stewardship.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-primary text-white text-sm font-medium rounded-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#impact" className="w-full sm:w-auto px-8 py-4 bg-surface text-ink text-sm font-medium rounded-sm hover:bg-gray-200 transition-colors flex items-center justify-center">
                Explore Our Impact
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. About the Foundation */}
      <section id="about" className="relative py-24 px-6 bg-surface overflow-hidden">
        <div className="absolute inset-0 z-0 bg-filipino-weave-red-brown opacity-50"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2 className="text-sm font-sans font-semibold tracking-widest uppercase text-secondary mb-4">Our Legacy</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                A Tradition of <br />Thoughtful Philanthropy
              </h3>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="prose prose-lg text-ink-light">
                <p className="mb-6">
                  Founded on the principles of strategic stewardship, the Enrique Zobel Foundation is dedicated to creating long-term, systemic change. We believe in empowering communities through targeted investments in education, environmental conservation, and social equity.
                </p>
                <p>
                  Our approach is measured, collaborative, and deeply committed to enduring impact. We do not seek short-term fixes, but rather sustainable solutions that build capacity and resilience for generations to come.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20 border-t border-gray-200 pt-16">
            {[
              { title: "Strategic Philanthropy", desc: "Evidence-based initiatives that address root causes rather than symptoms." },
              { title: "Enduring Partnerships", desc: "Collaborating with institutions and leaders who share our long-term vision." },
              { title: "Sustainable Stewardship", desc: "Protecting and nurturing resources to ensure viability for future generations." }
            ].map((value, idx) => (
              <FadeIn key={idx} delay={0.1 * idx}>
                <h4 className="font-serif text-xl text-primary mb-3">{value.title}</h4>
                <p className="text-ink-light text-sm leading-relaxed">{value.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Focus Areas / Programs */}
      <section id="programs" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-sm font-sans font-semibold tracking-widest uppercase text-secondary mb-4">Focus Areas</h2>
              <h3 className="text-4xl font-serif text-primary">Pillars of Impact</h3>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Education",
                desc: "Expanding access to quality education and empowering the next generation of leaders through comprehensive scholarships and institutional support.",
                img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Environment",
                desc: "Championing conservation efforts and sustainable practices to protect our natural heritage and promote ecological balance.",
                img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Community Development",
                desc: "Strengthening local economies and fostering resilient, self-sufficient communities through targeted infrastructure and livelihood programs.",
                img: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800&auto=format&fit=crop"
              }
            ].map((area, idx) => (
              <FadeIn key={idx} delay={0.1 * idx}>
                <div className="group cursor-pointer">
                  <div className="overflow-hidden rounded-sm mb-6 aspect-[4/3]">
                    <img 
                      src={area.img} 
                      alt={area.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-serif text-2xl text-primary mb-3">{area.title}</h4>
                  <p className="text-ink-light text-sm leading-relaxed mb-4">{area.desc}</p>
                  <div className="flex items-center text-secondary text-sm font-medium group-hover:text-primary transition-colors">
                    Learn More <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Impact Section */}
      <section id="impact" className="relative py-24 px-6 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 z-0 bg-filipino-weave-light"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-4 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/20">
              <div className="md:col-span-1 pb-8 md:pb-0 md:pr-8">
                <h2 className="text-sm font-sans font-semibold tracking-widest uppercase text-white/60 mb-4">Measured Outcomes</h2>
                <h3 className="text-3xl font-serif leading-tight">A Legacy of <br/>Quantifiable Change</h3>
              </div>
              {[
                { number: "50+", label: "Communities Supported" },
                { number: "120k+", label: "Lives Impacted" },
                { number: "25", label: "Years of Stewardship" }
              ].map((stat, idx) => (
                <div key={idx} className="pt-8 md:pt-0 md:pl-12 flex flex-col justify-center">
                  <div className="text-5xl md:text-6xl font-serif mb-2">{stat.number}</div>
                  <div className="text-sm font-medium tracking-wide uppercase text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Featured Initiatives */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-sm font-sans font-semibold tracking-widest uppercase text-secondary mb-4">Flagship Projects</h2>
              <h3 className="text-4xl font-serif text-primary">Featured Initiatives</h3>
            </div>
          </FadeIn>

          <div className="space-y-24">
            {[
              {
                title: "The Scholars Program",
                desc: "Providing comprehensive scholarships, leadership training, and mentorship to high-achieving students from underserved backgrounds. Our holistic approach ensures scholars are equipped not just academically, but as future community leaders.",
                outcome: "Over 1,200 scholars graduated and placed in leading industries.",
                img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop"
              },
              {
                title: "Coastal Conservation Initiative",
                desc: "A multi-year commitment to restoring marine ecosystems and supporting sustainable fishing practices in vulnerable coastal regions. We partner with local governments and NGOs to implement science-backed conservation strategies.",
                outcome: "Restored 500 hectares of mangroves and established 3 marine protected areas.",
                img: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1200&auto=format&fit=crop"
              }
            ].map((project, idx) => (
              <FadeIn key={idx}>
                <div className={`grid md:grid-cols-2 gap-12 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={idx % 2 !== 0 ? 'md:order-2' : ''}>
                    <div className="aspect-[4/3] rounded-sm overflow-hidden bg-surface">
                      <img 
                        src={project.img} 
                        alt={project.title} 
                        className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className={idx % 2 !== 0 ? 'md:order-1' : ''}>
                    <h4 className="text-3xl font-serif text-primary mb-6">{project.title}</h4>
                    <p className="text-ink-light text-lg leading-relaxed mb-8">{project.desc}</p>
                    <div className="p-6 bg-surface border-l-4 border-accent">
                      <span className="block text-xs font-bold uppercase tracking-wider text-accent mb-2">Key Outcome</span>
                      <p className="text-primary font-medium">{project.outcome}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trust & Credibility */}
      <section className="py-24 px-6 bg-surface border-y border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <svg className="w-10 h-10 mx-auto text-accent mb-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="text-2xl md:text-3xl font-serif text-primary leading-relaxed mb-12">
              "True philanthropy is not merely about giving, but about investing in the capacity of others to build a better future."
            </blockquote>
            
            <div className="pt-12 border-t border-gray-300">
              <p className="text-xs font-bold uppercase tracking-widest text-ink-light mb-8">Trusted by Leading Institutions</p>
              <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
                {/* Placeholder logos */}
                <div className="text-xl font-serif font-bold">Global<span className="font-sans font-light">Initiative</span></div>
                <div className="text-xl font-serif font-bold">Eco<span className="font-sans font-light">Alliance</span></div>
                <div className="text-xl font-serif font-bold">Edu<span className="font-sans font-light">Fund</span></div>
                <div className="text-xl font-serif font-bold">Apex<span className="font-sans font-light">Trust</span></div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section className="py-32 px-6 bg-accent text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=2069&auto=format&fit=crop" 
            alt="Traditional Red and Brown Textile" 
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-accent/90"></div>
        </div>
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/50 via-transparent to-transparent"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">Be Part of Meaningful Change</h2>
            <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
              We invite aligned organizations and individuals to join us in our mission. Together, we can amplify our impact and build a lasting legacy.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#contact" className="px-8 py-4 bg-white text-accent text-sm font-medium rounded-sm hover:bg-gray-100 transition-colors">
                Partner With Us
              </a>
              <a href="#contact" className="px-8 py-4 bg-black/20 text-white text-sm font-medium rounded-sm hover:bg-black/30 transition-colors backdrop-blur-sm">
                Make a Donation
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. Contact / Engagement */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <FadeIn>
              <div>
                <h2 className="text-sm font-sans font-semibold tracking-widest uppercase text-secondary mb-4">Connect</h2>
                <h3 className="text-4xl font-serif text-primary mb-6">Direct Inquiries</h3>
                <p className="text-ink-light mb-12 max-w-md">
                  For partnership opportunities, grant inquiries, or general information, please reach out to our office.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-secondary shrink-0" />
                    <div>
                      <h4 className="font-medium text-primary">Email</h4>
                      <p className="text-ink-light text-sm">inquiries@ezobelfoundation.org</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-secondary shrink-0" />
                    <div>
                      <h4 className="font-medium text-primary">Office</h4>
                      <p className="text-ink-light text-sm">Makati Central Business District<br/>Metro Manila, Philippines</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <form className="bg-surface p-8 rounded-sm" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-ink-light uppercase tracking-wider mb-2">Name</label>
                      <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="Jane Doe" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-light uppercase tracking-wider mb-2">Organization</label>
                      <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="Company / Institution" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-light uppercase tracking-wider mb-2">Email</label>
                    <input type="email" className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="jane@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-light uppercase tracking-wider mb-2">Message</label>
                    <textarea rows={4} className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-secondary transition-colors resize-none" placeholder="How can we collaborate?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-4 text-sm font-medium hover:bg-primary/90 transition-colors">
                    Submit Inquiry
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-ink text-white/60 py-16 px-6 border-t-4 border-accent">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="font-serif text-2xl text-white mb-6">Enrique Zobel Foundation</div>
            <p className="text-sm max-w-sm leading-relaxed">
              Fostering sustainable development, education, and environmental stewardship through strategic philanthropy and enduring partnerships.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6">Foundation</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Programs & Impact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Governance</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Transparency Report</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs">
          <p>&copy; {new Date().getFullYear()} Enrique Zobel Foundation. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
