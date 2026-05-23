import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Users, 
  Download, 
  Search, 
  Shield, 
  Zap, 
  CheckCircle2,
  Library,
  ArrowRight
} from 'lucide-react';
import Button from '../components/Button';
import SEO from '../components/SEO';

const LandingPage = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  const features = [
    {
      title: 'Vast Library',
      description: 'Access thousands of notes, PDFs, and links across all departments and semesters.',
      icon: Library,
      color: 'bg-blue-500'
    },
    {
      title: 'Smart Search',
      description: 'Find exactly what you need with our advanced subject-based filtering system.',
      icon: Search,
      color: 'bg-purple-500'
    },
    {
      title: 'Easy Sharing',
      description: 'Upload your own resources in seconds and help the student community grow.',
      icon: Zap,
      color: 'bg-amber-500'
    },
    {
      title: 'Secure & Verified',
      description: 'Every resource is moderated to ensure high quality and accuracy for students.',
      icon: Shield,
      color: 'bg-emerald-500'
    }
  ];

  const testimonials = [
    {
      name: "Alex Johnson",
      role: "CS Student",
      content: "StudyShare saved my life during finals. The notes are high quality and easy to find!",
      avatar: "https://ui-avatars.com/api/?name=Alex+Johnson"
    },
    {
      name: "Sarah Miller",
      role: "Mechanical Eng.",
      content: "I love how I can filter by my department and semester. It makes finding resources so fast.",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Miller"
    },
    {
      name: "Michael Chen",
      role: "IT Student",
      content: "Sharing my notes was easy and it feels great to help out other students in my year.",
      avatar: "https://ui-avatars.com/api/?name=Michael+Chen"
    }
  ];

  const steps = [
    { title: "Sign Up", desc: "Create your account in seconds using email or Google." },
    { title: "Browse", desc: "Use smart filters to find the exact resources you need." },
    { title: "Learn", desc: "Download materials or view them online to excel in your studies." }
  ];

  const stats = [
    { label: 'Total Resources', value: '5,000+', icon: FileText },
    { label: 'Active Students', value: '10,000+', icon: Users },
    { label: 'Monthly Downloads', value: '25,000+', icon: Download },
  ];

  return (
    <div className="bg-white dark:bg-dark-bg transition-colors duration-300">
      <SEO 
        title="Home" 
        description="Share and discover study resources, notes, and PDFs with students worldwide." 
      />
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 flex items-center justify-between px-6 lg:px-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="p-1.5 bg-primary-600 rounded-lg">
            <Library className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold dark:text-white">StudyShare</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden sm:block text-slate-600 dark:text-slate-300 font-medium hover:text-primary-600 transition-colors">
            Sign In
          </Link>
          <Link to="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-secondary-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary-600 uppercase bg-primary-50 dark:bg-primary-900/20 rounded-full">
              The Ultimate Resource Hub
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
              Unlock Your Potential with <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-500">
                Shared Knowledge.
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 mb-10">
              The most comprehensive platform for students to share, discover, and download high-quality study materials, notes, and resources.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button className="w-full sm:w-auto h-14 px-8 text-lg rounded-2xl shadow-xl shadow-primary-500/20">
                  Start Learning Now
                </Button>
              </Link>
              <Link to="/browse">
                <Button variant="secondary" className="w-full sm:w-auto h-14 px-8 text-lg rounded-2xl">
                  Browse Resources
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Image / Mockup Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="glass-card p-4 rounded-3xl overflow-hidden border-white/20">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=600&fit=crop" 
                  alt="Dashboard Preview" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold dark:text-white mb-4">Everything You Need to Excel</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Our platform is built by students, for students, focusing on ease of use and accessibility.</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div key={idx} variants={item} className="glass-card p-8 rounded-3xl hover:translate-y-[-8px] transition-transform duration-300">
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-current/20`}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-white dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold dark:text-white mb-4">How It Works</h2>
            <p className="text-slate-600 dark:text-slate-400">Your journey to academic excellence in three simple steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
            
            {steps.map((step, idx) => (
              <div key={idx} className="relative z-10 text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-xl shadow-primary-500/20">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto bg-primary-600 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full opacity-10">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="90" cy="10" r="40" fill="white" />
              <circle cx="10" cy="90" r="30" fill="white" />
            </svg>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-white">
                <div className="flex justify-center mb-4">
                  <stat.icon size={40} className="opacity-80" />
                </div>
                <div className="text-5xl font-black mb-2">{stat.value}</div>
                <div className="text-primary-100 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold dark:text-white mb-4">What Students Say</h2>
            <p className="text-slate-600 dark:text-slate-400">Join thousands of students who are already using StudyShare.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card p-8 rounded-3xl">
                <p className="text-slate-600 dark:text-slate-400 italic mb-6">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold dark:text-white">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 dark:border-slate-800 px-6">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-primary-600 rounded">
              <Library className="text-white" size={20} />
            </div>
            <span className="text-lg font-bold dark:text-white">StudyShare</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">© 2026 Study Resource Sharing Platform. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
