import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, Bell, Moon, Sun, Plus, Sparkles, 
  ChevronDown, LogOut, Settings, User, Stethoscope, X, ExternalLink, Menu
} from 'lucide-react';

export const Header = ({ onOpenAddPatient, onOpenAddPrescription, onToggleSidebar }) => {
  const { 
    doctorProfile, 
    activeTab, 
    setActiveTab, 
    isDarkMode, 
    setIsDarkMode, 
    notifications, 
    setNotifications,
    patients, 
    setSelectedPatientForDetail, 
    logout 
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  const searchRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return { title: 'Clinic Dashboard', desc: 'Welcome back, ' + doctorProfile.name };
      case 'patients': return { title: 'Patient Records (EHR)', desc: 'Manage electronic health records, vitals & patient history' };
      case 'appointments': return { title: 'Appointment Scheduling', desc: 'Calendar view & upcoming patient consultations' };
      case 'prescriptions': return { title: 'Prescription Generator', desc: 'Create, review, and print digitized prescriptions' };
      case 'ai': return { title: 'AI Clinical Assistant', desc: 'Intelligent workflow helper for healthcare providers' };
      case 'reports': return { title: 'Analytics & Practice Insights', desc: 'Key performance metrics, revenue & patient demographics' };
      case 'settings': return { title: 'Clinic & Doctor Settings', desc: 'Customize doctor profile, clinic letterhead & security' };
      default: return { title: 'MediFlow AI Platform', desc: 'Digital Clinic Workspace' };
    }
  };

  const searchMatches = globalSearch.trim() === '' ? [] : patients.filter(p => 
    p.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
    p.id.toLowerCase().includes(globalSearch.toLowerCase()) ||
    p.email.toLowerCase().includes(globalSearch.toLowerCase())
  ).slice(0, 5);

  const page = getPageTitle();
  const currentDateFormatted = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-3 transition-colors">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Left: Mobile Menu Toggle, Page Title & Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            title="Toggle Navigation Menu"
            type="button"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {page.title}
              {activeTab === 'ai' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 ai-glow">
                  <Sparkles className="w-3 h-3 text-brand-500" />
                  AI Active
                </span>
              )}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">{page.desc} • <span className="font-medium text-slate-700 dark:text-slate-300">{currentDateFormatted}</span></p>
          </div>
        </div>

        {/* Center: Global EHR Search Input */}
        <div className="relative flex-1 max-w-xs hidden xl:block" ref={searchRef}>
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input 
            type="text"
            placeholder="Search patient EHR, ID, or email..."
            value={globalSearch}
            onChange={(e) => {
              setGlobalSearch(e.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
            className="w-full pl-9 pr-8 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
          />
          {globalSearch && (
            <button onClick={() => { setGlobalSearch(''); setShowSearchResults(false); }} className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600">
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Instant Search Results Dropdown */}
          {showSearchResults && searchMatches.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50 animate-in fade-in">
              <p className="px-3 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Matching EHR Patients</p>
              {searchMatches.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => {
                    setSelectedPatientForDetail(p);
                    setActiveTab('patients');
                    setShowSearchResults(false);
                    setGlobalSearch('');
                  }}
                  className="px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/60 cursor-pointer flex items-center justify-between transition-colors"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{p.name}</p>
                    <p className="text-[10px] text-slate-400">{p.id} • {p.bloodGroup} • Age {p.age}</p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-brand-500" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Actions, Notifications, Profile */}
        <div className="flex items-center gap-2 lg:gap-3 flex-wrap justify-end">
          
          {/* Quick Action Buttons */}
          <button 
            type="button"
            onClick={onOpenAddPatient}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand-700 dark:text-brand-300 bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/40 dark:hover:bg-brand-900/60 rounded-xl transition-all border border-brand-200 dark:border-brand-800"
          >
            <Plus className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            Add Patient
          </button>

          <button 
            type="button"
            onClick={onOpenAddPrescription}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-all shadow-sm shadow-brand-500/20"
          >
            <Stethoscope className="w-4 h-4" />
            New Prescription
          </button>

          {/* Theme Switcher */}
          <button 
            type="button"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 pb-2 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Notifications</h4>
                  <button type="button" onClick={markAllRead} className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold hover:underline">Mark all read</button>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
                  {notifications.map(n => (
                    <div key={n.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                      <div className="flex items-start justify-between">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{n.title}</p>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Doctor Profile Menu */}
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 p-1.5 pl-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
            >
              <img 
                src={doctorProfile.avatar} 
                alt={doctorProfile.name}
                className="w-8 h-8 rounded-xl object-cover ring-2 ring-brand-500/30"
              />
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{doctorProfile.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">Chief Medical Officer</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{doctorProfile.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{doctorProfile.email}</p>
                  <p className="text-[10px] text-brand-600 dark:text-brand-400 font-medium mt-0.5">License: {doctorProfile.licenseNo}</p>
                </div>
                <button 
                  type="button"
                  onClick={() => { setActiveTab('settings'); setShowProfileMenu(false); }}
                  className="w-full px-4 py-2 text-xs text-left text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  Doctor Profile
                </button>
                <button 
                  type="button"
                  onClick={() => { setActiveTab('settings'); setShowProfileMenu(false); }}
                  className="w-full px-4 py-2 text-xs text-left text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  Clinic Settings
                </button>
                <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
                <button 
                  type="button"
                  onClick={() => { logout(); setShowProfileMenu(false); }}
                  className="w-full px-4 py-2 text-xs text-left text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2 font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
