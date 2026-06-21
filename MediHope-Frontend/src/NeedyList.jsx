import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sun, Moon, Home, ArrowLeft, User, Phone, MapPin,
  CreditCard, Users, Search, UserPlus, RefreshCw, Inbox
} from 'lucide-react';
import axios from 'axios';
import logo from "./assets/logo1.png";
import { server_url } from './config/url';

function NeedyList() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [needyList, setNeedyList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    loadNeedyList();
  }, [darkMode]);

  useEffect(() => { filterList(); }, [needyList, searchTerm]);

  const toggleDarkMode = () => {
    const n = !darkMode;
    setDarkMode(n);
    localStorage.setItem("darkMode", n.toString());
  };

  const loadNeedyList = async () => {
    try {
      setLoading(true);
      const response = await axios.get(server_url + '/needy/getall');
      if (response.data.status === true) setNeedyList(response.data.obj || []);
      else setNeedyList([]);
    } catch { setNeedyList([]); } finally { setLoading(false); }
  };

  const filterList = () => {
    let filtered = needyList;
    if (searchTerm.trim()) {
      filtered = filtered.filter(p =>
        (p.name && p.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.email && p.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.contact && p.contact.includes(searchTerm)) ||
        (p.aadhar && p.aadhar.includes(searchTerm))
      );
    }
    setFilteredList(filtered);
  };

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-500 font-sans antialiased ${
      darkMode ? "dark bg-slate-950 text-slate-100" : "bg-gradient-to-br from-indigo-50/50 via-purple-50/30 to-slate-50 text-slate-900"
    }`}>

      {/* Background Blobs */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-indigo-400/5 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-400/5 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full px-6 py-4 flex items-center justify-between bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="MediHope" className="w-9 h-9 rounded-full shadow-md border border-indigo-200 dark:border-indigo-500/30 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent tracking-wide">MediHope</span>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <ArrowLeft className="w-4 h-4" /><span className="hidden sm:inline">Back</span>
          </button>
          <Link to="/needy/dashboard" className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Home className="w-4 h-4" /><span>Dashboard</span>
          </Link>
          <Link to="/" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Home className="w-4 h-4" /><span className="hidden sm:inline">Home</span>
          </Link>
          <button onClick={toggleDarkMode} className="p-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </motion.div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/30 mb-4">
            <Users className="w-3.5 h-3.5" /> Beneficiary Registry
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Registered Beneficiaries</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base mb-6">
            View all registered individuals seeking assistance from our community network.
          </p>
          <Link to="/needy/register"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-sm font-semibold shadow-md shadow-emerald-500/10 transition-all">
            <UserPlus className="w-4 h-4" /> Register New Person
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Registered", value: needyList.length, icon: <Users className="w-4 h-4 text-indigo-500" /> },
            { label: "Showing Results", value: filteredList.length, icon: <Search className="w-4 h-4 text-emerald-500" /> },
            { label: "With Contact Info", value: needyList.filter(p => p.contact).length, icon: <Phone className="w-4 h-4 text-blue-500" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/30 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center">{stat.icon}</div>
              <div>
                <div className="text-xl font-extrabold">{stat.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Search Bar */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/30 rounded-2xl shadow-sm p-5 mb-8">
          <div className="max-w-md mx-auto">
            <label className="block text-xs font-semibold mb-1.5 text-slate-600 dark:text-slate-400">Search People</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search by name, email, contact, or Aadhaar..."
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </motion.div>

        {/* People Grid */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/30 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-slate-800/30">
            <div>
              <h2 className="font-bold text-lg">
                {searchTerm ? `Results for "${searchTerm}"` : 'All Registered People'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Showing {filteredList.length} of {needyList.length} people</p>
            </div>
            <button onClick={loadNeedyList} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500 mx-auto mb-3" />
                <p className="text-slate-500 dark:text-slate-400 text-sm">Loading registry...</p>
              </div>
            ) : filteredList.length === 0 ? (
              <div className="text-center py-16">
                <Inbox className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {searchTerm ? `No people found matching "${searchTerm}"` : 'No people registered yet'}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {searchTerm ? 'Try a different search term' : 'Start by registering the first person'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredList.map((person, index) => (
                  <motion.div key={index}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}
                    whileHover={{ y: -5 }}
                    className="group bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-5 hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-600 transition-all cursor-pointer">
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0 pr-3">
                        <h3 className="font-bold text-base mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">
                          {person.name || 'Unknown Name'}
                        </h3>
                        <div className="space-y-2">
                          {person.email && (
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <User className="w-3.5 h-3.5 flex-shrink-0" /><span className="truncate">{person.email}</span>
                            </div>
                          )}
                          {person.contact && (
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <Phone className="w-3.5 h-3.5 flex-shrink-0" /><span>{person.contact}</span>
                            </div>
                          )}
                          {person.address && (
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <MapPin className="w-3.5 h-3.5 flex-shrink-0" /><span className="truncate">{person.address}</span>
                            </div>
                          )}
                          {person.aadhar && (
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                              <CreditCard className="w-3.5 h-3.5 flex-shrink-0" />
                              <span className="font-mono">****-****-{person.aadhar?.slice(-4)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                        <User className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200/50 dark:border-slate-700/50">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Registered Beneficiary</span>
                      <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/30">
                        Active
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default NeedyList;
