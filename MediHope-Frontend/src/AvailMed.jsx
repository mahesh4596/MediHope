import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Sun, 
  Moon, 
  Pill, 
  Save, 
  Edit3, 
  Search, 
  Mail, 
  Phone, 
  Tag, 
  Building2, 
  Calendar, 
  Layers, 
  Hash, 
  FileText 
} from 'lucide-react';
import logo from "./assets/logo1.png";
import { server_url } from "./config/url";

function AvailMed() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode.toString());
    
    if (newDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const [formData, setFormData] = useState({
    emailid: "",
    contactno: "",
    medicine: "",
    company: "",
    expdate: "",
    packing: "",
    qty: "",
    info: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function doSave() {
    let url = server_url + "/medicine/save";

    let fd = new FormData();
    for (let prop in formData) {
      fd.append(prop, formData[prop]);
    }

    const { emailid, contactno, medicine, company, expdate, packing, qty } = formData;

    if (!emailid || !contactno || !medicine || !company || !expdate || !packing || !qty) {
      alert("Please fill all the required fields including contact number");
      return;
    }

    if (qty <= 0) {
      alert("Quantity must be greater than 0");
      return;
    }

    try {
      const resp = await axios.post(url, fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (resp.data.status === true) {
        alert(resp.data.msg);
        navigate('/donor/dashboard');
      } else {
        alert(resp.data.msg);
      }
    } catch (err) {
      alert("Server connection failed. Make sure your backend server is running.");
    }
  }

  async function doUpdate() {
    const url = server_url + "/medicine/update";

    let fd = new FormData();
    for (let prop in formData) {
      fd.append(prop, formData[prop]);
    }

    try {
      const resp = await axios.post(url, fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert(resp.data.msg);
    } catch (err) {
      alert("Server connection failed. Make sure your backend server is running.");
    }
  }

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 ${
      darkMode 
        ? "dark bg-slate-950 text-slate-100" 
        : "bg-gradient-to-br from-indigo-50/50 via-purple-50/50 to-pink-50/50 text-slate-900"
    } font-sans antialiased overflow-x-hidden pb-16`}>
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-450/10 dark:bg-emerald-600/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-teal-400/10 dark:bg-teal-600/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse duration-5000"></div>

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
          <button 
            onClick={handleGoBack}
            className="flex items-center gap-1.5 text-sm font-semibold text-slate-650 dark:text-slate-350 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
          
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
      <div className="pt-32 px-6 flex items-center justify-center max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 shadow-xl p-8 sm:p-10 rounded-3xl"
        >
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-250/50 dark:border-emerald-800/30 mb-4">
              <Pill className="w-3.5 h-3.5" /> Direct Medicine Donation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Donate Surpluses & Unopened Medicines
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
              Share unused medicines with those in need. Make sure they are not expired and packaging is intact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InputField 
              label="Email Address" 
              name="emailid" 
              type="email"
              value={formData.emailid} 
              onChange={handleChange} 
              icon={<Mail className="w-4 h-4" />}
            />
            <InputField 
              label="Contact Number" 
              name="contactno" 
              type="tel" 
              value={formData.contactno} 
              onChange={handleChange} 
              placeholder="e.g. +91 9876543210"
              icon={<Phone className="w-4 h-4" />}
            />
            <InputField 
              label="Medicine Name" 
              name="medicine" 
              value={formData.medicine} 
              onChange={handleChange} 
              placeholder="e.g. Paracetamol 500mg"
              icon={<Tag className="w-4 h-4" />}
            />
            <InputField 
              label="Manufacturer / Company" 
              name="company" 
              value={formData.company} 
              onChange={handleChange} 
              placeholder="e.g. Cipla, GSK"
              icon={<Building2 className="w-4 h-4" />}
            />
            <InputField 
              label="Expiry Date" 
              name="expdate" 
              type="date" 
              value={formData.expdate} 
              onChange={handleChange} 
              icon={<Calendar className="w-4 h-4" />}
            />
            <InputField 
              label="Quantity" 
              name="qty" 
              type="number" 
              value={formData.qty} 
              onChange={handleChange} 
              placeholder="e.g. 20"
              icon={<Hash className="w-4 h-4" />}
            />
          </div>

          <div className="mt-6">
            <InputField 
              label="Packaging Details" 
              name="packing" 
              value={formData.packing} 
              onChange={handleChange} 
              placeholder="e.g. Strip of 10 tablets, Bottle 100ml"
              icon={<Layers className="w-4 h-4" />}
            />
          </div>

          <div className="mt-6">
            <label className="flex items-center gap-1.5 text-sm font-semibold mb-2 text-slate-700 dark:text-slate-350">
              <FileText className="w-4 h-4 text-indigo-500" />
              <span>Other Information / Condition</span>
            </label>
            <textarea
              name="info"
              value={formData.info}
              onChange={handleChange}
              rows="3"
              placeholder="List storage conditions, brand details, or matching parameters..."
              className="w-full p-3 pl-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 placeholder-slate-400 dark:placeholder-slate-500 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-500 focus:border-transparent transition-all text-sm leading-relaxed"
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <button
              onClick={doSave}
              className="w-full sm:w-1/2 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Save className="w-4 h-4" /> Avail To Public
            </button>
            <button
              onClick={doUpdate}
              className="w-full sm:w-1/2 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-650 hover:from-blue-650 hover:to-indigo-700 text-white font-semibold shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Edit3 className="w-4 h-4" /> Update Record
            </button>
          </div>

          {/* Directory Lookup Footer Link */}
          <div className="border-t border-slate-200/50 dark:border-slate-800/30 mt-10 pt-8 text-center">
            <p className="text-sm text-slate-550 dark:text-slate-400 mb-4">
              Looking for something else? Access the full medicine bank.
            </p>
            <Link
              to="/listed-medicines"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-200 font-semibold shadow-sm hover:shadow transition-all group"
            >
              <Search className="w-4 h-4 group-hover:scale-110 transition-transform" /> Browse Available Medicines
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InputField({ label, name, type = "text", value, onChange, placeholder, icon }) {
  return (
    <div className="flex flex-col">
      <label className="block text-sm font-semibold mb-2 text-slate-750 dark:text-slate-350">{label}</label>
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-4 text-slate-400 dark:text-slate-500">
            {icon}
          </span>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder || label}
          className={`w-full p-3.5 ${icon ? 'pl-11' : 'pl-4'} rounded-2xl bg-slate-50 dark:bg-slate-800/50 placeholder-slate-405 dark:placeholder-slate-500 text-slate-800 dark:text-slate-100 border border-slate-250/50 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-500 focus:border-transparent transition-all text-sm`}
        />
      </div>
    </div>
  );
}

export default AvailMed;