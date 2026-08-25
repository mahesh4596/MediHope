import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Sun, 
  Moon, 
  Heart, 
  HeartHandshake, 
  Pill, 
  ArrowRight, 
  Activity, 
  Users, 
  ShieldCheck,
  MapPin,
  Sparkles,
  Instagram,
  Linkedin
} from "lucide-react";
import logo from "./assets/logo1.png";

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newDark = !darkMode;
    setDarkMode(newDark);
    localStorage.setItem("darkMode", newDark.toString());
  };

  const cardItems = [
    {
      title: "Needy Registration",
      desc: "Quickly onboard the underprivileged using our Aadhaar-powered AI OCR.",
      gradient: "from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-purple-600",
      icon: <Heart className="w-8 h-8 text-white" />,
      link: "/needy/register"
    },
    {
      title: "Become a Donor",
      desc: "Lend a helping hand by registering as a donor and providing critical aid.",
      gradient: "from-rose-500 to-pink-600 dark:from-rose-500 dark:to-pink-600",
      icon: <HeartHandshake className="w-8 h-8 text-white" />,
      link: "/donor/signup"
    },
    {
      title: "Medicine Donations",
      desc: "Donate unused medicines securely, manage listings, and track their journey.",
      gradient: "from-emerald-500 to-teal-600 dark:from-emerald-500 dark:to-teal-600",
      icon: <Pill className="w-8 h-8 text-white" />,
      link: "/donate/medicine"
    },
  ];

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 ${
      darkMode 
        ? "dark bg-slate-950 text-slate-100" 
        : "bg-gradient-to-br from-indigo-50/50 via-purple-50/50 to-pink-50/50 text-slate-900"
    } font-sans antialiased overflow-x-hidden`}>
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse duration-5000"></div>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 px-6 py-4 flex justify-between items-center transition-all duration-300 ${
        isScrolled
          ? "bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3"
          : "bg-transparent"
      }`}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img src={logo} alt="MediHope Logo" className="w-9 h-9 rounded-full shadow-md border border-indigo-200 dark:border-indigo-500/30 group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent tracking-wide">
            MediHope
          </span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <Link to="/listed-medicines" className="hidden sm:inline-block text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Available Medicines
          </Link>
          
          <Link 
            to="/signup" 
            className="relative px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-full shadow-md hover:shadow-indigo-500/25 transition-all active:scale-95"
          >
            Get Started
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

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 text-center max-w-4xl mx-auto flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/30 mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Direct Medicine & Aid Platform
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15]"
        >
          Bridging <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">Hope</span> and <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Care</span> to Those in Need
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Connecting generous donors directly with underprivileged communities to securely request, donate, and distribute essential medicines.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link 
            to="/donate/medicine" 
            className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 border border-transparent transition-all flex items-center justify-center gap-2 group"
          >
            Donate Medicine <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/listed-medicines" 
            className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold border border-slate-300 dark:border-slate-700 bg-white/30 dark:bg-slate-900/30 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
          >
            Find Medicines
          </Link>
        </motion.div>
      </section>

      {/* Cards Section */}
      <section className="py-16 px-6 relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            How <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">MediHope</span> Serves You
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Choose your path to help build a healthier and more compassionate community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cardItems.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative p-8 rounded-3xl shadow-md border border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-900/50 overflow-hidden group flex flex-col justify-between"
            >
              <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-indigo-500/5 group-hover:scale-150 transition-transform duration-500"></div>
              
              <div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-slate-600 dark:text-slate-450 text-sm leading-relaxed mb-8">{card.desc}</p>
              </div>

              <Link 
                to={card.link} 
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/50 transition-all w-fit border border-indigo-100 dark:border-indigo-800/50"
              >
                Access Section <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats / Impact Section */}
      <section className="py-20 px-6 bg-slate-100/50 dark:bg-slate-900/20 border-y border-slate-200/40 dark:border-slate-800/40 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Our Real-time Impact</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Every connection is a life touched and a community strengthened.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { number: "1.2K+", label: "Needy Registered", icon: <Users className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />, bg: "bg-indigo-50 dark:bg-indigo-900/30" },
              { number: "850+", label: "Active Donors", icon: <Heart className="w-7 h-7 text-rose-600 dark:text-rose-400" />, bg: "bg-rose-50 dark:bg-rose-900/30" },
              { number: "5.7K+", label: "Medicines Donated", icon: <Pill className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />, bg: "bg-emerald-50 dark:bg-emerald-900/30" },
              { number: "24+", label: "Cities Covered", icon: <MapPin className="w-7 h-7 text-amber-600 dark:text-amber-400" />, bg: "bg-amber-50 dark:bg-amber-900/30" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/30 shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center"
              >
                <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-extrabold bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-white dark:to-indigo-200 bg-clip-text text-transparent mb-1">{stat.number}</div>
                <div className="text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlight Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/30 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> Verification System
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            Safe, Transparent & Verified Medicine Distributions
          </h2>
          <p className="text-slate-600 dark:text-slate-450 leading-relaxed mb-6">
            Our platform provides OCR checking for recipient identification (like Aadhaar cards) and validates medicine submissions to prevent the redistribution of expired or dangerous products.
          </p>
          <div className="space-y-4">
            {[
              "AI Aadhaar validation checks for recipients",
              "Donor profile screening to prevent fraudulent requests",
              "Real-time tracking of medicine donation availability",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">✓</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-350">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-900 flex items-center justify-center p-12 text-center h-full min-h-[300px]"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent"></div>
          <div>
            <Activity className="w-16 h-16 text-indigo-500 animate-pulse mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Automated Verification</h3>
            <p className="text-slate-400 text-xs max-w-xs mx-auto">Helping hospitals and donors deliver help quickly, transparently, and securely.</p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t border-slate-250 dark:border-slate-900 ${
        darkMode ? "bg-slate-950 text-slate-400" : "bg-slate-50 text-slate-600"
      }`}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="MediHope Logo" className="w-8 h-8 rounded-full" />
              <span className="text-lg font-bold text-slate-900 dark:text-white">MediHope</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Connecting compassion with need. We provide a transparent framework for donating and receiving essential healthcare resources.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link></li>
              <li><Link to="/signup" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Sign Up</Link></li>
              <li><Link to="/listed-medicines" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Browse Medicines</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">Socials & Contact</h3>
            <div className="flex space-x-3">
              <a href="https://www.instagram.com/i_.am._mahesh/" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="Instagram"
                aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/mahesh-singla-999292324/" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="LinkedIn"
                aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 border-t border-slate-200/50 dark:border-slate-800/30 mt-8 pt-8 text-center text-xs text-slate-400 dark:text-slate-650">
          <p>
            © {new Date().getFullYear()} <strong>MediHope</strong> — Built with ♥ by Mahesh
          </p>
        </div>
      </footer>
    </div>
  );
}

