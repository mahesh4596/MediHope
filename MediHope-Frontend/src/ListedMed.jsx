import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Moon, Home, ArrowLeft, Pill, Search, Filter,
  Building2, Calendar, Phone, X, User, Mail, Layers,
  Package, AlertTriangle, CheckCircle, RefreshCw, Inbox
} from 'lucide-react';
import axios from 'axios';
import logo from "./assets/logo1.png";
import { server_url } from './config/url';

function ListedMed() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [donors, setDonors] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [emailFilter, setEmailFilter] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    loadMedicines();
    loadDonors();
  }, [darkMode]);

  useEffect(() => { filterMedicines(); }, [medicines, searchTerm, filterBy, emailFilter]);

  const toggleDarkMode = () => {
    const n = !darkMode;
    setDarkMode(n);
    localStorage.setItem("darkMode", n.toString());
  };

  const loadMedicines = async () => {
    try {
      setLoading(true);
      const response = await axios.get(server_url + '/medicine/fetch');
      if (response.data.status === true) setMedicines(response.data.data || []);
      else setMedicines([]);
    } catch { setMedicines([]); } finally { setLoading(false); }
  };

  const loadDonors = async () => {
    try {
      const response = await axios.get(server_url + '/donor/fetch');
      if (response.data.status === true) {
        const map = {};
        response.data.data.forEach(d => { if (d.emailid) map[d.emailid] = d; });
        setDonors(map);
      }
    } catch { setDonors({}); }
  };

  const getDonorName = (email) => donors[email]?.name || 'Anonymous Donor';

  const filterMedicines = () => {
    let filtered = medicines;
    if (emailFilter.trim()) filtered = filtered.filter(m => m.emailid?.toLowerCase().includes(emailFilter.toLowerCase()));
    if (searchTerm.trim()) filtered = filtered.filter(m =>
      m.medicine?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.company?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (filterBy !== 'all') {
      const today = new Date();
      filtered = filtered.filter(m => {
        if (!m.expdate) return true;
        const days = Math.ceil((new Date(m.expdate) - today) / 86400000);
        if (filterBy === 'expiring') return days <= 30 && days > 0;
        if (filterBy === 'valid') return days > 30;
        return true;
      });
    }
    setFilteredMedicines(filtered);
  };

  const getDaysUntilExpiry = (expdate) => {
    if (!expdate) return Infinity;
    return Math.ceil((new Date(expdate) - new Date()) / 86400000);
  };

  const getExpiryStatus = (expdate) => {
    const days = getDaysUntilExpiry(expdate);
    if (days <= 0) return { label: 'Expired', color: 'bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-400 border-rose-200/50 dark:border-rose-800/30' };
    if (days <= 30) return { label: 'Expiring Soon', color: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400 border-amber-200/50 dark:border-amber-800/30' };
    return { label: 'Valid', color: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-800/30' };
  };

  const totalMedicines = medicines.length;
  const expiringSoon = medicines.filter(m => { const d = getDaysUntilExpiry(m.expdate); return d <= 30 && d > 0; }).length;
  const validCount = medicines.filter(m => getDaysUntilExpiry(m.expdate) > 30).length;

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-500 font-sans antialiased ${
      darkMode ? "dark bg-slate-950 text-slate-100" : "bg-gradient-to-br from-pink-50/40 via-purple-50/30 to-slate-50 text-slate-900"
    }`}>

      {/* Background Blobs */}
      <div className="fixed top-0 right-1/4 w-96 h-96 bg-pink-400/5 dark:bg-pink-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-96 h-96 bg-purple-400/5 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full px-6 py-4 flex items-center justify-between bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 group">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="MediHope" className="w-9 h-9 rounded-full shadow-md border border-pink-200 dark:border-pink-500/30 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 dark:from-pink-400 dark:to-purple-400 bg-clip-text text-transparent tracking-wide">MediHope</span>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <ArrowLeft className="w-4 h-4" /><span className="hidden sm:inline">Back</span>
          </button>
          <Link to="/" className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all">
            <Home className="w-4 h-4" /><span className="hidden sm:inline">Home</span>
          </Link>
          <button onClick={loadMedicines} className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all" title="Refresh">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button onClick={toggleDarkMode} className="p-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </motion.div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 dark:bg-pink-950/50 text-pink-700 dark:text-pink-300 border border-pink-200/50 dark:border-pink-800/30 mb-4">
            <Pill className="w-3.5 h-3.5" /> Medicine Repository
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Available Medicines</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Browse medicines donated by our community. Search by name, company, or filter by donor email.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Listed", value: totalMedicines, icon: <Package className="w-4 h-4 text-indigo-500" /> },
            { label: "Expiring Soon", value: expiringSoon, icon: <AlertTriangle className="w-4 h-4 text-amber-500" /> },
            { label: "Valid Stock", value: validCount, icon: <CheckCircle className="w-4 h-4 text-emerald-500" /> },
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

        {/* Search & Filter Bar */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/30 rounded-2xl shadow-sm p-5 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Email filter */}
            <div>
              <label className="block text-xs font-semibold mb-1.5 text-slate-600 dark:text-slate-400">Filter by Donor Email</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input type="email" placeholder="donor@email.com" value={emailFilter}
                    onChange={(e) => setEmailFilter(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                  />
                </div>
                {emailFilter && (
                  <button onClick={() => setEmailFilter('')} className="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Search */}
            <div>
              <label className="block text-xs font-semibold mb-1.5 text-slate-600 dark:text-slate-400">Search Medicines</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input type="text" placeholder="Medicine name or company..." value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Status filter */}
            <div>
              <label className="block text-xs font-semibold mb-1.5 text-slate-600 dark:text-slate-400">Filter by Status</label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all appearance-none">
                  <option value="all">All Medicines</option>
                  <option value="valid">Valid (30+ days)</option>
                  <option value="expiring">Expiring Soon (≤30 days)</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Panel */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/30 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-slate-800/30">
            <div>
              <h2 className="font-bold text-lg">{emailFilter ? `Medicines from: ${emailFilter}` : 'All Available Medicines'}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Showing {filteredMedicines.length} of {totalMedicines} medicines</p>
            </div>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-pink-500 mx-auto mb-3" />
                <p className="text-slate-500 dark:text-slate-400 text-sm">Loading medicines...</p>
              </div>
            ) : filteredMedicines.length === 0 ? (
              <div className="text-center py-16">
                <Inbox className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1">No medicines found</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {emailFilter ? 'Try a different email' : 'Try adjusting your search or filters'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredMedicines.map((medicine, index) => {
                  const status = getExpiryStatus(medicine.expdate);
                  const days = getDaysUntilExpiry(medicine.expdate);
                  const isExpired = days <= 0;
                  return (
                    <motion.div key={index}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}
                      whileHover={{ y: -5 }}
                      className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-5 hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-md shadow-pink-500/20">
                          <Pill className="w-5 h-5 text-white" />
                        </div>
                        <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${status.color}`}>
                          {status.label}
                        </span>
                      </div>

                      <h3 className="font-bold text-base mb-3 break-words">{medicine.medicine || 'Unknown Medicine'}</h3>

                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <Building2 className="w-3.5 h-3.5 flex-shrink-0" /><span className="truncate">{medicine.company || '—'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{medicine.expdate ? new Date(medicine.expdate).toLocaleDateString('en-IN') : 'No expiry'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <Phone className="w-3.5 h-3.5 flex-shrink-0" /><span>{medicine.contactno || '—'}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200/50 dark:border-slate-700/50">
                        <span className="text-sm font-bold">Qty: {medicine.qty || 0}</span>
                        <button onClick={() => { setSelectedMedicine(medicine); setShowModal(true); }}
                          disabled={isExpired}
                          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                            isExpired
                              ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                              : 'bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white shadow-sm hover:shadow-pink-500/20 cursor-pointer'
                          }`}>
                          {isExpired ? 'Expired' : 'View Details'}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && selectedMedicine && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={closeModal => { setShowModal(false); setSelectedMedicine(null); }}>
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-slate-200/50 dark:border-slate-800/50">

              {/* Modal Header */}
              <div className="bg-gradient-to-r from-pink-500 to-rose-600 p-6 rounded-t-3xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Pill className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Medicine Details</h2>
                    <p className="text-pink-200 text-xs">Full listing information</p>
                  </div>
                </div>
                <button onClick={() => { setShowModal(false); setSelectedMedicine(null); }}
                  className="p-2 rounded-xl hover:bg-white/20 transition-all text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-2xl font-extrabold mb-1 break-words">{selectedMedicine.medicine}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getExpiryStatus(selectedMedicine.expdate).color}`}>
                      {getExpiryStatus(selectedMedicine.expdate).label}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-pink-600 dark:text-pink-400">{selectedMedicine.qty}</div>
                    <div className="text-xs text-slate-400">units</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { icon: <Building2 className="w-4 h-4 text-pink-500" />, label: 'Company', val: selectedMedicine.company },
                    { icon: <Calendar className="w-4 h-4 text-pink-500" />, label: 'Expiry', val: selectedMedicine.expdate ? new Date(selectedMedicine.expdate).toLocaleDateString('en-IN') : 'N/A' },
                    { icon: <Layers className="w-4 h-4 text-pink-500" />, label: 'Packing', val: selectedMedicine.packing || 'N/A' },
                    { icon: <Phone className="w-4 h-4 text-pink-500" />, label: 'Contact', val: selectedMedicine.contactno || 'N/A' },
                    { icon: <User className="w-4 h-4 text-pink-500" />, label: 'Donor', val: getDonorName(selectedMedicine.emailid) },
                    { icon: <Mail className="w-4 h-4 text-pink-500" />, label: 'Email', val: selectedMedicine.emailid || 'N/A' },
                  ].map((item, i) => (
                    <div key={i} className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                      <div className="flex items-center gap-1.5 mb-1">{item.icon}<span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.label}</span></div>
                      <p className="text-sm font-semibold break-all">{item.val}</p>
                    </div>
                  ))}
                </div>

                {selectedMedicine.info && (
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl mb-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Additional Info</p>
                    <p className="text-sm">{selectedMedicine.info}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => { setShowModal(false); setSelectedMedicine(null); }}
                    className="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                    Close
                  </button>
                  <button
                    disabled={getDaysUntilExpiry(selectedMedicine.expdate) <= 0}
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-pink-500/10">
                    {getDaysUntilExpiry(selectedMedicine.expdate) <= 0 ? 'Medicine Expired' : 'Request Medicine'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ListedMed;