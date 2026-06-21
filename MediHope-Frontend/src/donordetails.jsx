import { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Sun, Moon, Save, Edit3,
  Mail, User, Calendar, MapPin, Phone,
  GraduationCap, Briefcase, Camera, CreditCard, Search
} from 'lucide-react';
import logo from "./assets/logo1.png";
import { server_url } from "./config/url";

function DonorDetails() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const toggleDarkMode = () => {
    const n = !darkMode;
    setDarkMode(n);
    localStorage.setItem("darkMode", n.toString());
  };

  const [formData, setFormData] = useState({
    emailid: "", name: "", age: "", gender: "", curcity: "", curaddress: "",
    qualification: "", occupation: "", contact: "", adhaarpic: "", profilepic: ""
  });
  const [originalData, setOriginalData] = useState({ ...formData });
  const [previewAadhaar, setPreviewAadhaar] = useState("");
  const [previewProfile, setPreviewProfile] = useState("");
  const [originalPreviewAadhaar, setOriginalPreviewAadhaar] = useState("");
  const [originalPreviewProfile, setOriginalPreviewProfile] = useState("");
  const [fetchStatus, setFetchStatus] = useState(null); // 'success' | 'error' | null

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  const hasDataChanged = () => {
    const formChanged = Object.keys(formData).some(key => {
      if (key === 'adhaarpic' || key === 'profilepic') return false;
      return formData[key] !== originalData[key];
    });
    const imagesChanged =
      (previewAadhaar !== originalPreviewAadhaar) ||
      (previewProfile !== originalPreviewProfile) ||
      (formData.adhaarpic && typeof formData.adhaarpic === 'object') ||
      (formData.profilepic && typeof formData.profilepic === 'object');
    return formChanged || imagesChanged;
  };

  function handleImage(event) {
    const file = event.target.files[0];
    setFormData({ ...formData, adhaarpic: file });
    setPreviewAadhaar(URL.createObjectURL(file));
  }

  function handleImage2(event) {
    const file = event.target.files[0];
    setFormData({ ...formData, profilepic: file });
    setPreviewProfile(URL.createObjectURL(file));
  }

  async function fetchData() {
    if (!formData.emailid) { alert("Please enter email first"); return; }
    try {
      const resp = await fetch(server_url + `/donor/fetch/${formData.emailid}`);
      const data = await resp.json();
      if (data.status === true) {
        setFormData(data.obj);
        setOriginalData(data.obj);
        setPreviewAadhaar(data.obj.adhaarpic);
        setPreviewProfile(data.obj.profilepic);
        setOriginalPreviewAadhaar(data.obj.adhaarpic);
        setOriginalPreviewProfile(data.obj.profilepic);
        setFetchStatus('success');
      } else {
        setFetchStatus('error');
        alert(data.msg || "No existing data found");
      }
    } catch (error) {
      setFetchStatus('error');
      alert("Error fetching data: " + error.message);
    }
  }

  async function doSave() {
    if (!formData.emailid || !formData.name) { alert("Please fill in email and name fields"); return; }
    try {
      let fd = new FormData();
      for (let prop in formData) fd.append(prop, formData[prop]);
      const resp = await fetch(server_url + '/donor/save', { method: 'POST', body: fd });
      const data = await resp.json();
      if (data.status === true) { alert(data.msg); navigate('/donor/dashboard'); }
      else alert(data.msg);
    } catch (error) {
      alert("Error saving data: " + error.message);
    }
  }

  async function doUpdate() {
    try {
      let fd = new FormData();
      for (let prop in formData) fd.append(prop, formData[prop]);
      const resp = await fetch(server_url + '/donor/update', { method: 'POST', body: fd });
      const data = await resp.json();
      if (data.status === true) { alert(data.msg); navigate('/donor/dashboard'); }
      else alert(data.msg);
    } catch (error) {
      alert("Error updating data: " + error.message);
    }
  }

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
              🤝 Donor Registration Portal
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Donor Profile</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
              Join our donor network. Enter your email to fetch existing data or fill in details to register.
            </p>
          </div>

          {/* Email + Fetch */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                name="emailid" type="email" value={formData.emailid} onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            <button onClick={fetchData}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-sm font-semibold shadow-md transition-all whitespace-nowrap">
              <Search className="w-4 h-4" /> Fetch Data
            </button>
          </div>

          {fetchStatus === 'success' && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/50 dark:border-emerald-800/30 text-emerald-700 dark:text-emerald-400 text-sm font-semibold mb-6">
              ✓ Profile data loaded successfully!
            </div>
          )}

          {/* Form Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Full Name" name="name" icon={<User className="w-4 h-4" />} value={formData.name} onChange={handleChange} placeholder="e.g. Mahesh Singla" />
            <FormField label="Age" name="age" type="number" icon={<Calendar className="w-4 h-4" />} value={formData.age} onChange={handleChange} placeholder="e.g. 22" />

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-350">Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all">
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <FormField label="Current City" name="curcity" icon={<MapPin className="w-4 h-4" />} value={formData.curcity} onChange={handleChange} placeholder="e.g. Bathinda" />

            <div className="sm:col-span-2">
              <FormField label="Current Address" name="curaddress" icon={<MapPin className="w-4 h-4" />} value={formData.curaddress} onChange={handleChange} placeholder="e.g. #33318/A, Street No. 8, Pratap Nagar" />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-350">Qualification</label>
              <select name="qualification" value={formData.qualification} onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all">
                <option value="">Select Qualification</option>
                {["Below 10th","10th Pass","12th Pass","Diploma","Graduate","Postgraduate","PhD","MBBS","MD","Other"].map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-350">Occupation</label>
              <select name="occupation" value={formData.occupation} onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all">
                <option value="">Select Occupation</option>
                {["Student","Unemployed","Self-employed","Private Job","Government Job","Business","Retired","Other"].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div className="sm:col-span-2">
              <FormField label="Contact Number" name="contact" type="tel" icon={<Phone className="w-4 h-4" />} value={formData.contact} onChange={handleChange} placeholder="e.g. +91 9876543210" />
            </div>
          </div>

          {/* File Uploads */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            <FileUpload label="Aadhaar Card" name="adhaarpic" onChange={handleImage} preview={previewAadhaar} accent="indigo" icon={<CreditCard className="w-4 h-4 text-indigo-500" />} />
            <FileUpload label="Profile Picture" name="profilepic" onChange={handleImage2} preview={previewProfile} accent="purple" icon={<Camera className="w-4 h-4 text-purple-500" />} />
          </div>

          {/* Warnings */}
          {!formData.profilepic && !previewProfile && (
            <div className="mt-5 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/50 dark:border-amber-800/30 text-amber-700 dark:text-amber-400 text-sm font-medium">
              ⚠️ Please upload a profile picture to enable the Save button
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button onClick={doSave}
              disabled={!formData.profilepic && !previewProfile}
              className={`w-full sm:w-1/2 py-3.5 rounded-2xl font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all ${
                (!formData.profilepic && !previewProfile)
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-emerald-500/10 hover:shadow-emerald-500/20 cursor-pointer'
              }`}>
              <Save className="w-4 h-4" /> Save Profile
            </button>
            <button onClick={doUpdate}
              disabled={!hasDataChanged()}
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

function FormField({ label, name, type = "text", value, onChange, placeholder, icon }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-350">{label}</label>
      <div className="relative flex items-center">
        {icon && <span className="absolute left-4 text-slate-400 dark:text-slate-500">{icon}</span>}
        <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
          className={`w-full ${icon ? 'pl-11' : 'pl-4'} pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all`}
        />
      </div>
    </div>
  );
}

function FileUpload({ label, name, onChange, preview, accent, icon }) {
  const borderColor = accent === 'indigo' ? 'border-indigo-400 dark:border-indigo-500' : 'border-purple-400 dark:border-purple-500';
  const fileColor = accent === 'indigo' ? 'file:bg-indigo-500 hover:file:bg-indigo-600' : 'file:bg-purple-500 hover:file:bg-purple-600';
  return (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-semibold mb-2 text-slate-700 dark:text-slate-350">
        {icon}{label}
      </label>
      <input type="file" accept="image/*" name={name} onChange={onChange}
        className={`w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 ${fileColor} file:text-white file:rounded-xl file:px-4 file:py-1.5 file:border-0 file:font-medium file:text-xs transition-all text-sm text-slate-500 dark:text-slate-400`}
      />
      {preview && (
        <img src={preview} alt={`${label} Preview`}
          className={`mt-3 w-28 h-28 rounded-xl object-cover border-2 ${borderColor} shadow-md`}
        />
      )}
    </div>
  );
}

export default DonorDetails;