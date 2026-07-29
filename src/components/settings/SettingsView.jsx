import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Settings, User, Building, Moon, Sun, 
  Check, Save
} from 'lucide-react';

export const SettingsView = () => {
  const { doctorProfile, setDoctorProfile, isDarkMode, setIsDarkMode } = useApp();

  const [form, setForm] = useState({ ...doctorProfile });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDoctorProfile(form);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            Clinic & Doctor Profile Settings
          </h2>
          <p className="text-xs text-slate-500">Customize doctor credentials, clinic letterhead, security, and UI theme preferences</p>
        </div>

        {savedSuccess && (
          <span className="px-3 py-1.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-xl flex items-center gap-1.5">
            <Check className="w-4 h-4" />
            Settings Saved Successfully
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Doctor Credentials */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <User className="w-4 h-4 text-brand-600" />
            Attending Physician Credentials
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Doctor Full Name *</label>
              <input 
                type="text" required
                value={form.name} onChange={e=>setForm({...form, name: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Medical Specialty & Title *</label>
              <input 
                type="text" required
                value={form.specialty} onChange={e=>setForm({...form, specialty: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">State License Number *</label>
              <input 
                type="text" required
                value={form.licenseNo} onChange={e=>setForm({...form, licenseNo: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Official Doctor Email</label>
              <input 
                type="email" required
                value={form.email} onChange={e=>setForm({...form, email: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Clinic & Letterhead Details */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Building className="w-4 h-4 text-brand-600" />
            Clinic Letterhead & Address Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Clinic Name (Rx Header) *</label>
              <input 
                type="text" required
                value={form.clinicName} onChange={e=>setForm({...form, clinicName: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Clinic Helpline Phone</label>
              <input 
                type="text" required
                value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Clinic Full Address</label>
              <input 
                type="text" required
                value={form.clinicAddress} onChange={e=>setForm({...form, clinicAddress: e.target.value})}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Interface Theme & Preferences */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Moon className="w-4 h-4 text-brand-600" />
            Appearance & Theme
          </h3>

          <div className="flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Dark Mode Interface</p>
              <p className="text-slate-500">Switch between clean clinical light mode and midnight dark mode.</p>
            </div>
            <button 
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-xl font-bold flex items-center gap-2 transition-all ${
                isDarkMode ? 'bg-amber-400/20 text-amber-300 border border-amber-500/30' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              {isDarkMode ? 'Dark Mode Active' : 'Light Mode Active'}
            </button>
          </div>
        </div>

        {/* Save Changes Button */}
        <div className="flex items-center justify-end">
          <button 
            type="submit"
            className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-500/25 flex items-center gap-2 transition-all"
          >
            <Save className="w-4 h-4" />
            Save Profile & Clinic Settings
          </button>
        </div>

      </form>

    </div>
  );
};
