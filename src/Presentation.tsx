import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { 
  Search, Clock, Users, Laptop, Shield, Zap, Database, 
  Server, Brain, Video, Smartphone, Github,
  CheckCircle, Lock, TrendingUp, Target, Coffee, Package, 
  Palette, Braces, Component, ChevronLeft, ChevronRight
} from 'lucide-react';

type Slide = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
type UserRole = 'student' | 'recruiter' | 'admin';

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState<Slide>(1);
  const [activeTab, setActiveTab] = useState<UserRole>('student');
  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentSlide < 10) {
        setCurrentSlide((currentSlide + 1) as Slide);
      }
      if (e.key === 'ArrowLeft' && currentSlide > 1) {
        setCurrentSlide((currentSlide - 1) as Slide);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Slide animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.slide-content', {
        opacity: 0,
        y: 50,
        duration: 0.7,
        ease: 'power3.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, [currentSlide]);

  const dashboardData = {
    student: {
      features: ['Browse 1000+ Jobs', 'One-Click Apply', 'Resume Builder', 'Application Tracking'],
    },
    recruiter: {
      features: ['Post Job Listings', 'Shortlist Candidates', 'Direct Messaging', 'Analytics Dashboard'],
    },
    admin: {
      features: ['User Management', 'Platform Analytics', 'Content Moderation', 'System Configuration'],
    }
  };

  const nextSlide = () => {
    if (currentSlide < 10) setCurrentSlide((currentSlide + 1) as Slide);
  };

  const prevSlide = () => {
    if (currentSlide > 1) setCurrentSlide((currentSlide - 1) as Slide);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#030014] text-white overflow-hidden">
      {/* Aurora Background */}
      <div className="aurora-bg">
        <div className="aurora-gradient-1" />
        <div className="aurora-gradient-2" />
        <div className="aurora-gradient-3" />
      </div>

      {/* Floating Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Slide Content */}
      <div className="slide-content relative min-h-screen flex items-center justify-center px-6">
        {/* Slide 1: Title Slide */}
        {currentSlide === 1 && (
          <section className="text-center max-w-5xl mx-auto">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-gradient mb-6">
              ZidioConnect
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-4">
              Job Portal Platform
            </p>
            <p className="text-xl md:text-2xl text-gray-400 mb-8">
              Connecting Students with Career Opportunities
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm mb-6">
              <span className="text-purple-300">Spring Boot & React</span>
              <span className="text-gray-500">|</span>
              <span className="text-cyan-300">Full-Stack Platform</span>
            </div>
            <p className="text-gray-500 mt-12">
              Created by <span className="text-purple-300">Jijo G</span>
            </p>
          </section>
        )}

        {/* Slide 2: Problem Statement */}
        {currentSlide === 2 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              Problem Statement
            </h2>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Current Challenges in the Job Market
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="p-6 rounded-xl border border-red-500/30 bg-red-500/5 backdrop-blur-sm">
                <Search className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl text-white mb-2">Job Discovery Challenge</h3>
                <p className="text-gray-400">Students struggle to find relevant internships and job opportunities</p>
              </div>
              <div className="p-6 rounded-xl border border-red-500/30 bg-red-500/5 backdrop-blur-sm">
                <Users className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl text-white mb-2">Recruiter Challenge</h3>
                <p className="text-gray-400">Recruiters face difficulty in reaching qualified candidates</p>
              </div>
              <div className="p-6 rounded-xl border border-red-500/30 bg-red-500/5 backdrop-blur-sm">
                <Clock className="w-12 h-12 text-red-400 mb-4" />
                <h3 className="text-xl text-white mb-2">Process Inefficiency</h3>
                <p className="text-gray-400">Manual application processes are time-consuming</p>
              </div>
            </div>

            <div className="max-w-3xl mx-auto p-8 rounded-xl border border-red-500/30 bg-red-500/5 backdrop-blur-sm text-center">
              <h3 className="text-2xl text-red-300 mb-4">Impact</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <span className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-200">
                  Missed Opportunities
                </span>
                <span className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-200">
                  Delayed Placements
                </span>
                <span className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-200">
                  Inefficient Hiring
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Slide 3: Solution Overview */}
        {currentSlide === 3 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-6 text-gradient-purple-cyan">
              Solution Overview
            </h2>
            <p className="text-xl text-center mb-4 text-white max-w-3xl mx-auto">
              ZidioConnect: A comprehensive web-based job portal platform
            </p>
            <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
              Streamlined, efficient, and user-friendly hiring process
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: 'Role-based Access', desc: 'Students, Recruiters, Admin' },
                { icon: TrendingUp, title: 'Real-time Job Postings', desc: 'Live applications & updates' },
                { icon: CheckCircle, title: 'Resume Management', desc: 'Upload & builder system' },
                { icon: Target, title: 'Application Tracking', desc: 'Complete workflow system' },
                { icon: Users, title: 'Messaging System', desc: 'In-app notifications' },
                { icon: Zap, title: 'User-Friendly', desc: 'Intuitive interface design' }
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm"
                >
                  <feature.icon className="w-10 h-10 text-cyan-400 mb-3" />
                  <h3 className="text-xl text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Slide 4: System Architecture */}
        {currentSlide === 4 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              System Architecture
            </h2>
            <p className="text-gray-400 text-center mb-12">
              Full-stack technology stack with industry-standard frameworks
            </p>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
                  <h3 className="text-2xl text-purple-300 mb-3 flex items-center gap-3">
                    <Laptop className="w-6 h-6" />
                    Frontend
                  </h3>
                  <ul className="pl-9 space-y-2 text-gray-300">
                    <li>• React 18 with TypeScript</li>
                    <li>• Tailwind CSS for styling</li>
                    <li>• Vite for build tooling</li>
                    <li>• TanStack Query for state</li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm">
                  <h3 className="text-2xl text-cyan-300 mb-3 flex items-center gap-3">
                    <Server className="w-6 h-6" />
                    Backend
                  </h3>
                  <ul className="pl-9 space-y-2 text-gray-300">
                    <li>• Spring Boot 3.3</li>
                    <li>• Java 17</li>
                    <li>• Spring Security with JWT</li>
                    <li>• RESTful API Architecture</li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-pink-500/30 bg-pink-500/10 backdrop-blur-sm">
                  <h3 className="text-2xl text-pink-300 mb-3 flex items-center gap-3">
                    <Database className="w-6 h-6" />
                    Database & Deployment
                  </h3>
                  <ul className="pl-9 space-y-2 text-gray-300">
                    <li>• MySQL 8.0</li>
                    <li>• JPA/Hibernate ORM</li>
                    <li>• Docker Containerization</li>
                    <li>• Cloud-ready deployment</li>
                  </ul>
                </div>
              </div>

              <div className="p-8 rounded-xl border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm">
                <h3 className="text-2xl text-cyan-300 mb-6 text-center">Tech Stack Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                    <Coffee className="w-6 h-6 text-orange-400" />
                    <span className="text-gray-300">Java & Spring Boot</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                    <Component className="w-6 h-6 text-blue-400" />
                    <span className="text-gray-300">React with TypeScript</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                    <Database className="w-6 h-6 text-teal-400" />
                    <span className="text-gray-300">MySQL Database</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                    <Package className="w-6 h-6 text-indigo-400" />
                    <span className="text-gray-300">Docker Containers</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Slide 5: User Roles & Features */}
        {currentSlide === 5 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              User Roles & Features
            </h2>
            <p className="text-gray-400 text-center mb-12">
              Tailored experiences for every user type
            </p>

            <div className="flex justify-center gap-4 mb-12">
              {(['student', 'recruiter', 'admin'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveTab(role)}
                  className={`px-8 py-4 rounded-lg border transition-all duration-300 capitalize ${
                    activeTab === role
                      ? 'border-purple-400 bg-purple-500/20 text-white'
                      : 'border-purple-500/30 bg-purple-500/5 text-gray-400 hover:text-white'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {dashboardData[activeTab].features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm"
                >
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-gray-200 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Slide 6: Student Module Features */}
        {currentSlide === 6 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              Student Module Features
            </h2>
            <p className="text-gray-400 text-center mb-12">
              Comprehensive tools for job discovery and applications
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Search, title: 'Job Discovery' },
                { icon: Target, title: 'One-Click Apply' },
                { icon: TrendingUp, title: 'Application Tracking' },
                { icon: CheckCircle, title: 'Profile Management' },
                { icon: Database, title: 'Resume Builder' },
                { icon: Users, title: 'Notifications' }
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm"
                >
                  <feature.icon className="w-10 h-10 text-cyan-400 mb-4" />
                  <h3 className="text-xl text-white mb-2">{feature.title}</h3>
                </div>
              ))}
            </div>

            <div className="mt-12 max-w-4xl mx-auto">
              <h3 className="text-2xl text-center text-purple-300 mb-8">Application Flow</h3>
              <div className="grid md:grid-cols-4 gap-4">
                {['Browse Jobs', 'Select Position', 'Review Details', 'Submit'].map((step, i) => (
                  <div key={i} className="p-4 rounded-lg border border-purple-500/30 bg-purple-500/10 text-center">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border-2 border-purple-400 flex items-center justify-center mx-auto mb-2">
                      <span className="text-purple-300">{i + 1}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Slide 7: Database Design & API */}
        {currentSlide === 7 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              Database & API Design
            </h2>
            <p className="text-gray-400 text-center mb-12">
              Robust relational schema and RESTful architecture
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 rounded-xl border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
                <h3 className="text-2xl text-purple-300 mb-6">Key Entities</h3>
                <ul className="space-y-3">
                  {[
                    'Users (Student, Recruiter, Admin)',
                    'Jobs (postings with details)',
                    'Applications (linking students & jobs)',
                    'Resumes (file management)',
                    'Messages (communication)',
                    'Notifications (alerts)'
                  ].map((entity, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Database className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{entity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-xl border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm">
                <h3 className="text-2xl text-cyan-300 mb-6">Entity Relationships</h3>
                <ul className="space-y-3">
                  {[
                    'One-to-Many: User → Applications',
                    'Many-to-One: Application → Job',
                    'One-to-One: User → Resume',
                    'One-to-Many: User → Messages',
                    'Many-to-One: Job → Recruiter',
                    'One-to-Many: User → Notifications'
                  ].map((rel, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <TrendingUp className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{rel}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm text-center">
              <h3 className="text-xl text-blue-300 mb-4">API Endpoints: 50+</h3>
              <p className="text-gray-400">RESTful API with JWT Authentication, Pagination, and Comprehensive Filtering</p>
            </div>
          </section>
        )}

        {/* Slide 8: Security & Performance */}
        {currentSlide === 8 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              Security & Performance
            </h2>
            <p className="text-gray-400 text-center mb-12">
              Enterprise-grade security and optimized performance
            </p>

            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl text-purple-300 mb-6">Security Features</h3>
                <div className="space-y-4">
                  {[
                    { icon: Lock, title: 'JWT Authentication' },
                    { icon: Shield, title: 'BCrypt Encryption' },
                    { icon: CheckCircle, title: 'CORS Protection' },
                    { icon: Lock, title: 'Input Validation' },
                    { icon: Shield, title: 'Role-Based Access' }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-3 p-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
                      <feature.icon className="w-6 h-6 text-purple-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl text-cyan-300 mb-6">Performance Optimizations</h3>
                <div className="space-y-4">
                  {[
                    { icon: Zap, title: 'Query Caching' },
                    { icon: Target, title: 'Lazy Loading' },
                    { icon: Database, title: 'DB Indexing' },
                    { icon: Server, title: 'Containerization' },
                    { icon: Zap, title: 'API Pagination' }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-3 p-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
                      <feature.icon className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Slide 9: Project Outcomes */}
        {currentSlide === 9 && (
          <section className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl text-center mb-4 text-gradient-purple-cyan">
              Project Outcomes
            </h2>
            <p className="text-gray-400 text-center mb-16">
              A production-ready platform delivering measurable results
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <div className="p-6 rounded-xl border border-purple-500/30 bg-purple-500/10 text-center">
                <div className="text-4xl font-bold text-purple-300 mb-2">50+</div>
                <p className="text-gray-400">API Endpoints</p>
              </div>
              <div className="p-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-center">
                <div className="text-4xl font-bold text-cyan-300 mb-2">3</div>
                <p className="text-gray-400">User Roles</p>
              </div>
              <div className="p-6 rounded-xl border border-pink-500/30 bg-pink-500/10 text-center">
                <div className="text-4xl font-bold text-pink-300 mb-2">100%</div>
                <p className="text-gray-400">Responsive Design</p>
              </div>
              <div className="p-6 rounded-xl border border-green-500/30 bg-green-500/10 text-center">
                <div className="text-4xl font-bold text-green-300 mb-2">✓</div>
                <p className="text-gray-400">Production Ready</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-xl border border-green-500/30 bg-green-500/5">
                <h3 className="text-2xl text-green-300 mb-4">Benefits Delivered</h3>
                <ul className="space-y-3">
                  {[
                    '✓ Streamlined job application process',
                    '✓ Real-time application tracking',
                    '✓ Enhanced recruiter efficiency',
                    '✓ Improved candidate matching'
                  ].map((benefit, i) => (
                    <li key={i} className="text-gray-300">{benefit}</li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-xl border border-blue-500/30 bg-blue-500/5">
                <h3 className="text-2xl text-blue-300 mb-4">Technical Achievement</h3>
                <ul className="space-y-3">
                  {[
                    '✓ Full-stack development experience',
                    '✓ Scalable architecture design',
                    '✓ Enterprise security practices',
                    '✓ Cloud-ready deployment'
                  ].map((achievement, i) => (
                    <li key={i} className="text-gray-300">{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Slide 10: Conclusion & Thank You */}
        {currentSlide === 10 && (
          <section className="text-center max-w-4xl mx-auto">
            <h2 className="text-7xl md:text-8xl text-gradient mb-6">
              Thank You!
            </h2>
            <p className="text-2xl text-gray-400 mb-12">
              Questions & Discussion
            </p>

            <div className="p-8 rounded-xl border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm mb-12">
              <h3 className="text-2xl text-purple-300 mb-6">Key Takeaways</h3>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div className="space-y-3">
                  <p className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> Bridges gap between students and recruiters</p>
                  <p className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> Modern full-stack architecture</p>
                </div>
                <div className="space-y-3">
                  <p className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> Production-ready application</p>
                  <p className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> Scalable and secure platform</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mb-12">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 transition"
              >
                <Github className="w-6 h-6" />
                GitHub Repository
              </a>
            </div>

            <p className="text-gray-500 mt-12">
              © Presented by <span className="text-purple-300">Jijo G</span>
            </p>
          </section>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-50">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 1}
          title="Previous Slide"
          className="p-3 rounded-full border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <ChevronLeft className="w-6 h-6 text-purple-300" />
        </button>

        <div className="px-6 py-3 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
          <span className="text-purple-300 font-semibold">{currentSlide} / 10</span>
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === 10}
          title="Next Slide"
          className="p-3 rounded-full border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <ChevronRight className="w-6 h-6 text-purple-300" />
        </button>
      </div>

      {/* Keyboard hint */}
      <div className="fixed top-8 right-8 text-xs text-gray-500">
        Use ← → or arrow keys to navigate
      </div>
    </div>
  );
}
