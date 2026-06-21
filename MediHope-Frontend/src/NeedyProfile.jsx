import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Sun, Moon, Save, Edit3,
  Mail, Phone, User, Calendar, MapPin,
  CreditCard, ScanLine, Search, Sparkles
} from 'lucide-react';
import logo from "./assets/logo1.png";
import { server_url } from './config/url';

export default function NeedyProfileRegistration() {
  const navigate = useNavigate();
  const location = useLocation();
  const editId = location.state?.editId;
  const editMode = !!editId;
  
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  const [formData, setFormData] = useState({
    email: '', contact: '', name: '', dob: '', gender: '', address: ''
  });
  const [originalData, setOriginalData] = useState({
    email: '', contact: '', name: '', dob: '', gender: '', address: ''
  });

  const [aadhaarFront, setAadhaarFront] = useState(null);
  const [aadhaarBack, setAadhaarBack] = useState(null);
  const [previewFront, setPreviewFront] = useState(null);
  const [previewBack, setPreviewBack] = useState(null);
  const [originalPreviewFront, setOriginalPreviewFront] = useState(null);
  const [originalPreviewBack, setOriginalPreviewBack] = useState(null);

  const loadNeedyData = async (id) => {
    try {
      const response = await axios.get(server_url + `/needy/fetch/${id}`);
      if (response.data.status === true) {
        const data = response.data.obj;
        const loadedData = {
          email: data.email || '', contact: data.contact || '', name: data.name || '',
          dob: data.dob || '', gender: data.gender || '', address: data.address || ''
        };
        setFormData(loadedData);
        setOriginalData(loadedData);
        if (data.aadhaarFrontUrl) { setPreviewFront(data.aadhaarFrontUrl); setOriginalPreviewFront(data.aadhaarFrontUrl); }
        if (data.aadhaarBackUrl) { setPreviewBack(data.aadhaarBackUrl); setOriginalPreviewBack(data.aadhaarBackUrl); }
      }
    } catch (error) {
      console.error("Error loading needy data:", error);
      alert("Error loading data for editing");
    }
  };

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  const hasDataChanged = () => {
    const formChanged = Object.keys(formData).some(key => formData[key] !== originalData[key]);
    const imagesChanged =
      (previewFront !== originalPreviewFront) || (previewBack !== originalPreviewBack) ||
      aadhaarFront !== null || aadhaarBack !== null;
    return formChanged || imagesChanged;
  };

  async function handleAadhaarFrontUpload(event) {
    const file = event.target.files[0];
    setFormData({ ...formData, aadhaarFront: file });
    setAadhaarFront(file);
    setPreviewFront(URL.createObjectURL(file));

    const fd = new FormData();
    fd.append("aadhaarFront", file);

    try {
      const res = await axios.post(server_url + "/needy/aadhaar", fd);
      if (res.data.status) {
        const extractedData = res.data.data;
        setFormData(prev => ({
          ...prev,
          name: extractedData.name || "",
          dob: extractedData.dob || "",
          gender: extractedData.gender || ""
        }));
        alert("Aadhaar data extracted successfully!");
      } else {
        alert("OCR failed to extract data: " + res.data.msg);
      }
    } catch (err) {
      console.error("OCR Error:", err);
      alert("Error during OCR: " + err.message);
    }
  }

  async function handleAadhaarBackUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    setAadhaarBack(file);
    setPreviewBack(URL.createObjectURL(file));

    const fd = new FormData();
    fd.append("aadhaarBack", file);

    try {
      setFormData(prev => ({ ...prev, address: "Reading address..." }));
      const res = await axios.post(server_url + "/needy/aadhaarback", fd);
      if (res.data.status) {
        setFormData(prev => ({ ...prev, address: res.data.address, aadhaarBack: file }));
      } else {
        setFormData(prev => ({ ...prev, address: "" }));
        alert("Address extraction failed. Please enter manually.");
      }
    } catch (err) {
      alert("Error processing image. Please try again or enter manually.");
      setFormData(prev => ({ ...prev, address: "" }));
    }
  }

  async function handleFetch() {
    try {
      const res = await axios.get(server_url + `/needy/fetch/${formData.email}`);
      if (res.data.status == true) {
        const data = res.data.obj;
        const fetchedData = {
          email: data.email, contact: data.contact, name: data.name,
          dob: data.dob, gender: data.gender, address: data.address
        };
        setFormData(fetchedData);
        setOriginalData(fetchedData);
        setPreviewFront(res.data.obj.aadhaarFrontUrl);
        setPreviewBack(res.data.obj.aadhaarBackUrl);
        setOriginalPreviewFront(res.data.obj.aadhaarFrontUrl);
        setOriginalPreviewBack(res.data.obj.aadhaarBackUrl);
      } else { alert("Needy not found"); }
    } catch (err) { alert("Error: " + err.message); }
  }

  async function doSave() {
    let url = server_url + "/needy/save";
    let fd = new FormData();
    for (let prop in formData) fd.append(prop, formData[prop]);
    let resp = await axios.post(url, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    if (resp.data.status == true) { alert(resp.data.msg); navigate('/needy/dashboard'); }
    else alert(resp.data.msg);
  }

  async function doUpdate() {
    let url = server_url + "/needy/update";
    let fd = new FormData();
    for (let prop in formData) fd.append(prop, formData[prop]);
    let resp = await axios.post(url, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    if (resp.data.status == true) { alert(resp.data.msg); navigate('/needy/dashboard'); }
    else alert(resp.data.msg);
  }

  const canSave = (aadhaarFront || previewFront) && (aadhaarBack || previewBack);

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-500 font-sans antialiased ${
      darkMode ? "dark bg-slate-950 text-slate-100" : "bg-gradient-to-br from-indigo-50/50 via-purple-50/30 to-slate-50 text-slate-900"
    }`}>

      {/* Background Blobs */}
      <div className="fixed top-0 right-1/4 w-96 h-96 bg-indigo-400/5 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-96 h-96 bg-purple-400/5 dark:bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <nav className="fixed w-full z-50 px-6 py-4 flex justify-between items-center bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="MediHope Logo" className="w-9 h-9 rounded-full shadow-md border border-indigo-200 dark:border-indigo-500/30 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent tracking-wide">MediHope</span>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-350 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <ArrowLeft className="w-4 h-4" /><span className="hidden sm:inline">Go Back</span>
          </button>
          <button onClick={toggleDarkMode} className="p-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </motion.div>
      </nav>

      <div className="pt-28 pb-16 px-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl shadow-xl p-8 sm:p-10">

          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered Registration
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              {editMode ? 'Update Beneficiary Profile' : 'Beneficiary Registration'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-lg mx-auto">
              {editMode
                ? 'Update the profile using our AI-powered Aadhaar recognition for accurate data extraction.'
                : 'Register a beneficiary using our AI-powered Aadhaar OCR for instant, accurate data extraction.'}
            </p>
          </div>

          {/* Email + Fetch */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="email" name="email" value={formData.email} onChange={handleChange}
                placeholder="Beneficiary email address"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <button onClick={handleFetch}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-sm font-semibold shadow-md transition-all whitespace-nowrap">
              <Search className="w-4 h-4" /> Fetch Data
            </button>
          </div>

          {/* Contact */}
          <div className="mb-6">
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="tel" name="contact" value={formData.contact}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, ''); // only digits
                  if (val.length <= 10) setFormData({ ...formData, contact: val });
                }}
                maxLength={10}
                placeholder="Enter 10-digit mobile number"
                className={`w-full pl-11 pr-20 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                  formData.contact && formData.contact.length === 10
                    ? 'border-emerald-400 dark:border-emerald-600 focus:ring-emerald-500'
                    : formData.contact && formData.contact.length > 0
                    ? 'border-amber-400 dark:border-amber-600 focus:ring-amber-500'
                    : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500'
                }`}
              />
              {formData.contact && (
                <span className={`absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold ${
                  formData.contact.length === 10 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                }`}>
                  {formData.contact.length}/10
                </span>
              )}
            </div>
            {formData.contact && formData.contact.length > 0 && formData.contact.length < 10 && (
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1.5 ml-1">
                ⚠️ Please enter all 10 digits ({10 - formData.contact.length} remaining)
              </p>
            )}
          </div>

          {/* Aadhaar Card Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Aadhaar Front */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border-2 border-indigo-200/50 dark:border-indigo-800/30">
              <h3 className="flex items-center gap-2 font-bold text-indigo-700 dark:text-indigo-300 text-base mb-4">
                <ScanLine className="w-4 h-4" /> Aadhaar Front
              </h3>
              <input type="file" accept="image/*" onChange={handleAadhaarFrontUpload}
                className="mb-4 text-sm text-slate-500 dark:text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-100 dark:file:bg-indigo-900/50 file:text-indigo-700 dark:file:text-indigo-300 hover:file:bg-indigo-200 dark:hover:file:bg-indigo-800 file:font-medium file:text-xs transition-colors"
              />
              {previewFront && (
                <div className="mb-4">
                  <img src={previewFront} alt="Aadhaar Front" className="w-28 h-28 rounded-xl object-cover border-2 border-indigo-300 dark:border-indigo-600 shadow-md" />
                </div>
              )}

              <div className="space-y-3">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input type="text" name="dob" value={formData.dob} onChange={handleChange} placeholder="DOB (dd-mm-yyyy)"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
                <select name="gender" value={formData.gender} onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Aadhaar Back */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border-2 border-purple-200/50 dark:border-purple-800/30">
              <h3 className="flex items-center gap-2 font-bold text-purple-700 dark:text-purple-300 text-base mb-4">
                <MapPin className="w-4 h-4" /> Aadhaar Back (Address)
              </h3>
              <input type="file" accept="image/*" onChange={handleAadhaarBackUpload}
                className="mb-4 text-sm text-slate-500 dark:text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-purple-100 dark:file:bg-purple-900/50 file:text-purple-700 dark:file:text-purple-300 hover:file:bg-purple-200 dark:hover:file:bg-purple-800 file:font-medium file:text-xs transition-colors"
              />
              {previewBack && (
                <div className="mb-4">
                  <img src={previewBack} alt="Aadhaar Back" className="w-full max-w-[16rem] h-auto rounded-xl object-contain border-2 border-purple-300 dark:border-purple-600 shadow-md" />
                </div>
              )}
              <textarea name="address" value={formData.address} onChange={handleChange}
                placeholder="Address will be auto-filled from Aadhaar back upload"
                rows="4"
                className="w-full p-3 rounded-xl bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all leading-relaxed"
              />
            </div>
          </div>

          {/* Warnings */}
          {!canSave && (
            <div className="mt-5 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/50 dark:border-amber-800/30 text-amber-700 dark:text-amber-400 text-sm font-medium">
              ⚠️ Please upload both Aadhaar front and back images to enable the Save button
            </div>
          )}

          {!hasDataChanged() && (originalData.email || editMode) && (
            <div className="mt-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-800/30 text-blue-700 dark:text-blue-400 text-sm font-medium">
              ℹ️ Make changes to the form or images to enable the Update button
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button onClick={doSave} disabled={!canSave}
              className={`w-full sm:w-1/2 py-3.5 rounded-2xl font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all ${
                !canSave
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-emerald-500/10 hover:shadow-emerald-500/20 cursor-pointer'
              }`}>
              <Save className="w-4 h-4" /> Save Profile
            </button>
            <button onClick={doUpdate} disabled={!hasDataChanged()}
              className={`w-full sm:w-1/2 py-3.5 rounded-2xl font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all ${
                !hasDataChanged()
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer'
              }`}>
              <Edit3 className="w-4 h-4" /> Update Profile
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
