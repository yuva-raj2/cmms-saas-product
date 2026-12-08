import { motion } from 'framer-motion';
import { ArrowRight, Factory } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link for routing
import DigitalTwin from './DigitalTwin';
import FeatureSection from './FeatureSection';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Factory className="w-6 h-6 text-teal-400" />
            <span className="text-xl font-bold tracking-tight">YUVITRA <span className="text-gray-500">CMMS</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#twin" className="hover:text-white transition-colors">Digital Twin</a>
            <a href="#contact" className="hover:text-white transition-colors">Enterprise</a>
          </div>
          {/* Changed button to a Link to go to the Dashboard */}
          <Link to="/dashboard" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
            Login to App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center md:text-left"
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium">
            Next-Gen Industry 4.0 SaaS
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
            Maintenance, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
              Reimagined.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            The first AI-driven Digital Twin CMMS built for Manufacturing and Food Tech. 
            Predict failures, visualize machinery in 3D, and eliminate unplanned downtime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link to="/dashboard" className="flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-black px-8 py-3.5 rounded-full font-semibold transition-all">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-8 py-3.5 rounded-full font-semibold transition-all border border-gray-700">
              View Documentation
            </button>
          </div>
        </motion.div>

        {/* 3D Canvas Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 w-full"
        >
          <DigitalTwin />
        </motion.div>
      </section>

      {/* Features Section */}
      <FeatureSection />

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6 text-center text-gray-500 text-sm">
        <p>© 2026 YUVITRA Labs. Built for the future of Indian Manufacturing.</p>
      </footer>
    </div>
  );
}