import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Sun, 
  Moon, 
  Heart, 
  HeartHandshake, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import logo from "./assets/logo1.png";

export default function Signup() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode.toString());
  };

  const handleUserTypeSelection = (userType) => {
    if (userType === 'recipient') {
      navigate('/needy/register');
    } else if (userType === 'donor') {
      navigate('/donor/signup');
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode 
        ? "dark bg-slate-950 text-slate-100" 
        : "bg-gradient-to-br from-indigo-50/50 via-purple-50/50 to-pink-50/50 text-slate-900"
    } font-sans antialiased overflow-x-hidden`}>
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse duration-5000"></div>

      {/* Navbar */}
      <nav className="fixed w-full z-50 px-6 py-4 flex justify-between items-center bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="MediHope Logo" className="w-9 h-9 rounded-full shadow-md border border-indigo-200 dark:border-indigo-500/30 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent tracking-wide">
              MediHope
            </span>
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <Link to="/" className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200"
            title={darkMode ? "Light Mode" : "Dark Mode"}
          >
            {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
        </motion.div>
      </nav>

      {/* Main Content */}
      <div className="pt-32 pb-20 px-6 flex flex-col items-center max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/30 mb-4">
            <Sparkles className="w-3 h-3" /> Start Your Journey
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Join Our Caring Community
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Choose your role to get started. Donate medicines to help or request items securely.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Needy Registration Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            onClick={() => handleUserTypeSelection('recipient')}
            className="group cursor-pointer bg-white dark:bg-slate-900/50 p-8 rounded-3xl shadow-md border border-slate-200/60 dark:border-slate-800/50 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">I Need Assistance</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                Register as a recipient to request essential medicines, healthcare products, and receive help verified by our AI platform.
              </p>
              
              <div className="space-y-3 mb-8">
                {[
                  "OCR scanning for quick ID onboarding",
                  "Secure requests with immediate matches",
                  "Free distribution of essential medicines",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-[10px] font-bold">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 group-hover:translate-y-0 active:scale-98">
              Register as Recipient <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Donor Registration Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            onClick={() => handleUserTypeSelection('donor')}
            className="group cursor-pointer bg-white dark:bg-slate-900/50 p-8 rounded-3xl shadow-md border border-slate-200/60 dark:border-slate-800/50 hover:border-emerald-450 dark:hover:border-emerald-500 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform mb-6">
                <HeartHandshake className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">I Want to Help</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                Register as an individual or medical donor. Post lists of surplus/unopened medicines, track matches, and distribute aid to those in need.
              </p>
              
              <div className="space-y-3 mb-8">
                {[
                  "List available unused medicines easily",
                  "Direct correlation with recipient requests",
                  "Gain certification and badge rewards",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 group-hover:translate-y-0 active:scale-98">
              Become a Donor <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Informative Workflow Step Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-20 w-full bg-white dark:bg-slate-900/40 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/30 text-center"
        >
          <h3 className="text-2xl font-bold mb-8">How it Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Create Account", desc: "Select your role, verify your profile details, and set up your portal.", color: "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400" },
              { step: "2", title: "Submit Request or Post", desc: "Add details of desired medicines or list excess medicines available.", color: "bg-purple-100 dark:bg-purple-900/70 text-purple-650 dark:text-purple-305" },
              { step: "3", title: "Fulfill Connection", desc: "Verify coordinates, receive verification clearance, and complete distribution.", color: "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400" },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center font-bold text-lg mb-4`}>
                  {item.step}
                </div>
                <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
