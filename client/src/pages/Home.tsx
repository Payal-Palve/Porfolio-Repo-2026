import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ExternalLink, Code2, Cloud, Database, Zap } from "lucide-react";
import { useEffect } from "react";

/**
 * Design Philosophy: Modern Minimalist with Neon Accents
 * - Deep navy backgrounds (#0B192C, #0D1164) with neon cyan (#3DC2EC) and purple (#B13BFF) accents
 * - Asymmetric layouts with diagonal cuts and staggered animations
 * - Poppins Bold for headlines, Inter for body text
 * - AOS animations for scroll-triggered effects
 */

export default function Home() {
  useEffect(() => {
    // Reinitialize AOS after component mount
    if (window.AOS) {
      window.AOS.refresh();
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="container flex justify-between items-center py-4">
          <div className="text-2xl font-bold gradient-text">Payal</div>
          <div className="flex gap-6">
            <a href="#about" className="text-sm hover:text-primary transition-colors">About</a>
            <a href="#experience" className="text-sm hover:text-primary transition-colors">Experience</a>
            <a href="#projects" className="text-sm hover:text-primary transition-colors">Projects</a>
            <a href="#skills" className="text-sm hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background with gradient */}
        <div 
          className="absolute inset-0 -z-10 opacity-40"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663401910761/H5j5sPu9XWCJn5gN7N7p5d/hero-gradient-eFKkRhzv6eJQdbcjCCo7Pk.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div data-aos="fade-up" data-aos-delay="0" className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary text-lg font-semibold">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Hi, I'm <span className="gradient-text">Payal Palve</span>
              </h1>
              <p className="text-2xl text-muted-foreground">Associate Software Engineer</p>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Specializing in backend development with Java and Spring Boot. Building enterprise-grade applications, exploring cloud infrastructure, and passionate about clean code and scalable systems.
            </p>

            <div className="flex gap-4 pt-4">
              <a href="#contact" className="cta-button">Get In Touch</a>
              <a href="#projects" className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold transition-all duration-300 hover:bg-primary/10">View My Work</a>
            </div>

            <div className="flex gap-6 pt-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={24} />
              </a>
              <a href="mailto:payalpalve19@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Right - Profile Circle */}
          <div data-aos="fade-up" data-aos-delay="200" className="flex justify-center">
            <div className="profile-circle neon-glow">
              <div className="profile-circle-inner bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                <div className="text-6xl font-bold gradient-text">P</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-divider bg-gradient-to-b from-background to-card/20">
        <div className="container">
          <div data-aos="fade-up" className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div data-aos="fade-up" data-aos-delay="100" className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm an Associate Software Engineer with a passion for building robust backend systems. Currently working at Kytes (ProductDossier), where I contribute to enterprise asset management applications using Java and Spring Boot.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With a strong foundation in full-stack development and hands-on experience in AWS cloud infrastructure, I'm actively developing DevOps capabilities and exploring modern cloud technologies.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe in writing clean, scalable code and collaborating effectively in agile environments. When I'm not coding, you'll find me exploring new technologies and contributing to the developer community.
              </p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="space-y-4">
              <div className="skill-card">
                <div className="flex items-center gap-3 mb-2">
                  <Code2 className="text-primary" size={24} />
                  <h3 className="text-xl font-bold">Backend Development</h3>
                </div>
                <p className="text-muted-foreground">Java, Spring Boot, RESTful APIs, Database Design</p>
              </div>

              <div className="skill-card">
                <div className="flex items-center gap-3 mb-2">
                  <Cloud className="text-accent" size={24} />
                  <h3 className="text-xl font-bold">Cloud & DevOps</h3>
                </div>
                <p className="text-muted-foreground">AWS, Docker, CI/CD, Infrastructure as Code</p>
              </div>

              <div className="skill-card">
                <div className="flex items-center gap-3 mb-2">
                  <Database className="text-cyan-400" size={24} />
                  <h3 className="text-xl font-bold">Databases</h3>
                </div>
                <p className="text-muted-foreground">MySQL, Oracle, Data Modeling, Query Optimization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-divider">
        <div className="container">
          <div data-aos="fade-up" className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
          </div>

          <div className="space-y-8">
            {/* Current Role */}
            <div data-aos="fade-up" data-aos-delay="100" className="project-card">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-bold">Associate Software Engineer</h3>
                    <p className="text-primary font-semibold">Kytes (ProductDossier)</p>
                  </div>
                  <span className="text-muted-foreground">June 2024 – Present</span>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <p className="text-muted-foreground">• Contributed to the design and development of enterprise asset management applications using Java and Spring Boot</p>
                <p className="text-muted-foreground">• Developed RESTful APIs supporting asset creation, allocation, updates, and dependency management</p>
                <p className="text-muted-foreground">• Implemented backend utilities for recalculation logic to maintain data consistency across asset lifecycle changes</p>
                <p className="text-muted-foreground">• Worked on production issue analysis, structured logging, and system monitoring to improve application stability</p>
              </div>
            </div>

            {/* Previous Role */}
            <div data-aos="fade-up" data-aos-delay="200" className="project-card">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-bold">UI Developer Intern</h3>
                    <p className="text-primary font-semibold">Shardeen IT Solutions</p>
                  </div>
                  <span className="text-muted-foreground">May 2022 – August 2022</span>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <p className="text-muted-foreground">• Designed and developed responsive user interfaces for web applications</p>
                <p className="text-muted-foreground">• Collaborated with cross-functional teams to solve real-world UI/UX challenges</p>
                <p className="text-muted-foreground">• Implemented design improvements to enhance usability and performance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-divider bg-gradient-to-b from-background to-card/20">
        <div className="container">
          <div data-aos="fade-up" className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div data-aos="fade-up" data-aos-delay="100" className="project-card">
              <div className="h-40 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                <Zap className="text-cyan-400" size={48} />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">Asset Management System</h3>
                <p className="text-muted-foreground">Enterprise application for managing assets, allocations, and dependencies with Bryntum Scheduler integration</p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Java</span>
                  <span className="tech-badge">Spring Boot</span>
                  <span className="tech-badge">Bryntum Scheduler</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div data-aos="fade-up" data-aos-delay="200" className="project-card">
              <div className="h-40 bg-gradient-to-br from-purple-500/20 to-orange-500/20 flex items-center justify-center">
                <Database className="text-purple-400" size={48} />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">Scheduler Migration</h3>
                <p className="text-muted-foreground">Migrated legacy company calendar system to Syncfusion Scheduler with enhanced performance and maintainability</p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">JavaScript</span>
                  <span className="tech-badge">Syncfusion</span>
                  <span className="tech-badge">Spring Boot</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div data-aos="fade-up" data-aos-delay="300" className="project-card">
              <div className="h-40 bg-gradient-to-br from-orange-500/20 to-cyan-500/20 flex items-center justify-center">
                <Cloud className="text-orange-400" size={48} />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">AWS Cloud Infrastructure</h3>
                <p className="text-muted-foreground">Designed and deployed VPC with multi-AZ setup, load balancing, and security groups following least privilege</p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">AWS</span>
                  <span className="tech-badge">VPC</span>
                  <span className="tech-badge">EC2</span>
                  <span className="tech-badge">ALB</span>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div data-aos="fade-up" data-aos-delay="400" className="project-card">
              <div className="h-40 bg-gradient-to-br from-cyan-500/20 to-orange-500/20 flex items-center justify-center">
                <Code2 className="text-cyan-400" size={48} />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">Dockerized Java Application</h3>
                <p className="text-muted-foreground">Created custom Docker images for Java applications with automated build and deployment pipeline</p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Docker</span>
                  <span className="tech-badge">Java</span>
                  <span className="tech-badge">AWS EC2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-divider">
        <div className="container">
          <div data-aos="fade-up" className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Programming Languages */}
            <div data-aos="fade-up" data-aos-delay="100" className="skill-card">
              <h3 className="text-xl font-bold mb-4 text-primary">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                <span className="tech-badge">Java</span>
                <span className="tech-badge">SQL</span>
                <span className="tech-badge">JavaScript</span>
                <span className="tech-badge">Bash</span>
              </div>
            </div>

            {/* Backend Technologies */}
            <div data-aos="fade-up" data-aos-delay="200" className="skill-card">
              <h3 className="text-xl font-bold mb-4 text-accent">Backend Technologies</h3>
              <div className="flex flex-wrap gap-2">
                <span className="tech-badge">Spring</span>
                <span className="tech-badge">Spring Boot</span>
                <span className="tech-badge">RESTful APIs</span>
                <span className="tech-badge">Maven</span>
              </div>
            </div>

            {/* Cloud & DevOps */}
            <div data-aos="fade-up" data-aos-delay="300" className="skill-card">
              <h3 className="text-xl font-bold mb-4 text-cyan-400">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                <span className="tech-badge">AWS EC2</span>
                <span className="tech-badge">AWS S3</span>
                <span className="tech-badge">VPC</span>
                <span className="tech-badge">Docker</span>
                <span className="tech-badge">CI/CD</span>
              </div>
            </div>

            {/* Databases */}
            <div data-aos="fade-up" data-aos-delay="400" className="skill-card">
              <h3 className="text-xl font-bold mb-4 text-purple-400">Databases</h3>
              <div className="flex flex-wrap gap-2">
                <span className="tech-badge">MySQL</span>
                <span className="tech-badge">Oracle</span>
                <span className="tech-badge">Data Modeling</span>
              </div>
            </div>

            {/* Tools & Platforms */}
            <div data-aos="fade-up" data-aos-delay="500" className="skill-card">
              <h3 className="text-xl font-bold mb-4 text-orange-400">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                <span className="tech-badge">Git</span>
                <span className="tech-badge">GitLab</span>
                <span className="tech-badge">Postman</span>
                <span className="tech-badge">Eclipse</span>
              </div>
            </div>

            {/* UI Integration */}
            <div data-aos="fade-up" data-aos-delay="600" className="skill-card">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">UI Integration</h3>
              <div className="flex flex-wrap gap-2">
                <span className="tech-badge">Bryntum Scheduler</span>
                <span className="tech-badge">Syncfusion</span>
                <span className="tech-badge">JavaScript</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="section-divider bg-gradient-to-b from-background to-card/20">
        <div className="container">
          <div data-aos="fade-up" className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Education & Certifications</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <div data-aos="fade-up" data-aos-delay="100" className="project-card">
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Bachelor of Technology</h3>
                <p className="text-primary font-semibold mb-2">Zeal College of Engineering and Research, Pune</p>
                <p className="text-muted-foreground mb-4">Computer Science & Engineering</p>
                <p className="text-lg font-bold text-accent">CGPA: 8.80</p>
                <p className="text-muted-foreground">July 2019 – June 2023</p>
              </div>
            </div>

            {/* Certifications */}
            <div data-aos="fade-up" data-aos-delay="200" className="space-y-4">
              <div className="skill-card">
                <h3 className="text-xl font-bold mb-2">Java Full Stack Developer</h3>
                <p className="text-primary font-semibold">Seed Infotech</p>
                <p className="text-muted-foreground">October 2023 – May 2024</p>
              </div>

              <div className="skill-card">
                <h3 className="text-xl font-bold mb-2">Executive Program in DevOps with AWS</h3>
                <p className="text-primary font-semibold">IT Vedant</p>
                <p className="text-muted-foreground">November 2025 – Present</p>
              </div>

              <div className="skill-card">
                <h3 className="text-xl font-bold mb-2">AWS Community Participation</h3>
                <p className="text-muted-foreground">1,220 reward points earned through active participation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-divider">
        <div className="container max-w-2xl">
          <div data-aos="fade-up" className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Connect</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mx-auto" />
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="project-card p-8 text-center space-y-6">
            <p className="text-lg text-muted-foreground">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>

            <div className="space-y-4">
              <a href="mailto:payalpalve19@gmail.com" className="block">
                <p className="text-muted-foreground mb-2">Email</p>
                <p className="text-xl font-semibold text-primary hover:text-accent transition-colors">payalpalve19@gmail.com</p>
              </a>

              <a href="tel:+919022023823" className="block">
                <p className="text-muted-foreground mb-2">Phone</p>
                <p className="text-xl font-semibold text-primary hover:text-accent transition-colors">+91 9022023823</p>
              </a>

              <div>
                <p className="text-muted-foreground mb-2">Location</p>
                <p className="text-xl font-semibold">Pune, Maharashtra</p>
              </div>
            </div>

            <div className="flex justify-center gap-8 pt-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors">
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-accent/20 text-accent rounded-lg hover:bg-accent/30 transition-colors">
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-8">
        <div className="container text-center text-muted-foreground">
          <p>© 2024 Payal Palve. All rights reserved.</p>
          <p className="text-sm mt-2">Designed with passion and built with modern web technologies</p>
        </div>
      </footer>
    </div>
  );
}

// Extend Window interface for AOS
declare global {
  interface Window {
    AOS: any;
  }
}
