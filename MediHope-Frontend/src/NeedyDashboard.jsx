import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sun, Moon, Home, LogOut, UserPlus, List, Pill,
  ArrowRight, RefreshCw, Users, HeartHandshake, Inbox
} from "lucide-react";
import axios from "axios";
import logo from "./assets/logo1.png";
import { server_url } from "./config/url";

export default function NeedyDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [needyList, setNeedyList] = useState([]);
  const [medicineList, setMedicineList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    loadNeedyData();
    loadMedicineData();
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const loadNeedyData = async () => {
    try {
      const res = await axios.get(server_url + "/needy/getall");
      setNeedyList(res.data.obj || []);
    } catch {
      setNeedyList([]);
    }
  };

  const loadMedicineData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(server_url + "/medicine/fetch");
      setMedicineList(res.data.data || []);
    } catch {
      setMedicineList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/");
  };

  const quickLinks = [
    {
      to: "/needy/register", label: "Register Person", sub: "Add a new beneficiary",
      icon: <UserPlus className="w-6 h-6 text-white" />,
      gradient: "from-indigo-500 to-violet-600", shadow: "shadow-indigo-500/20"
    },
    {
      to: "/needy/list", label: "View Registry", sub: "All registered beneficiaries",
      icon: <List className="w-6 h-6 text-white" />,
      gradient: "from-blue-500 to-cyan-600", shadow: "shadow-blue-500/20"
    },
    {
      to: "/listed-medicines", label: "Request Medicine", sub: "Explore available stock",
      icon: <Pill className="w-6 h-6 text-white" />,
      gradient: "from-purple-500 to-pink-600", shadow: "shadow-purple-500/20"
    },
  ];

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-500 font-sans antialiased ${
      darkMode ? "dark bg-slate-950 text-slate-100" : "bg-gradient-to-br from-indigo-50/50 via-purple-50/30 to-slate-50 text-slate-900"
    }`}>

      {/* Background blobs */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-400/5 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-indigo-400/5 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full px-6 py-4 flex items-center justify-between bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
          <img src={logo} alt="MediHope" className="w-9 h-9 rounded-full shadow-md border border-purple-200 dark:border-purple-500/30" />
          <div>
            <span className="text-lg font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">MediHope</span>
            <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 -mt-0.5 tracking-widest uppercase">Needy Portal</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Home className="w-4 h-4" /><span className="hidden sm:inline">Home</span>
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all">
            <LogOut className="w-4 h-4" /><span className="hidden sm:inline">Logout</span>
          </button>
          <button onClick={toggleDarkMode} className="p-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </motion.div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Welcome Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Community <span className="bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">Care Centre</span> 🏥
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Manage beneficiary registrations and access available medicines.</p>
        </motion.div>

        {/* Stat chips */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: "Registered Needy", value: needyList.length, icon: <Users className="w-4 h-4 text-purple-500" /> },
            { label: "Medicines Available", value: medicineList.length, icon: <Pill className="w-4 h-4 text-emerald-500" /> },
            { label: "Partnerships", value: "Active", icon: <HeartHandshake className="w-4 h-4 text-rose-500" /> },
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

        {/* Quick Action Cards */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {quickLinks.map((card, i) => (
            <Link to={card.to} key={i} className="group">
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}
                className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/30 shadow-sm hover:shadow-lg transition-all flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.gradient} shadow-md ${card.shadow} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {card.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-base">{card.label}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Available Medicines Panel */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/30 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 pb-4 border-b border-slate-200/50 dark:border-slate-800/30">
            <div>
              <h2 className="text-xl font-bold">Available Medicines</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Medicines currently listed by donors for distribution</p>
            </div>
            <button onClick={loadMedicineData} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all mt-3 sm:mt-0">
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto mb-3" />
                <p className="text-slate-500 dark:text-slate-400 text-sm">Loading medicines...</p>
              </div>
            ) : medicineList.length === 0 ? (
              <div className="text-center py-12">
                <Inbox className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1">No medicines available</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Check back later when donors list new medicines</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {medicineList.slice(0, 6).map((med, index) => (
                    <motion.div key={index}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
                      className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl border border-slate-200/50 dark:border-slate-700/50 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-md shadow-purple-500/20">
                          <Pill className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-400 border border-purple-200/50 dark:border-purple-800/30">
                          Available
                        </span>
                      </div>
                      <h3 className="font-bold text-base mb-2 break-words">{med.medicine}</h3>
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500 dark:text-slate-400"><span className="font-semibold">Company:</span> {med.company}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400"><span className="font-semibold">Quantity:</span> {med.qty} units</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400"><span className="font-semibold">Expires:</span> {med.expdate ? new Date(med.expdate).toLocaleDateString('en-IN') : 'N/A'}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {medicineList.length > 6 && (
                  <div className="text-center mt-6">
                    <Link to="/listed-medicines" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white text-sm font-semibold hover:from-purple-600 hover:to-pink-700 transition-all shadow-md">
                      <Pill className="w-4 h-4" /> View All Medicines
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
