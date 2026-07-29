import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, Users, Calendar, FileText, Sparkles, 
  BarChart3, Settings, Globe, Shield, RefreshCw, ChevronRight, Stethoscope
} from 'lucide-react';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const { activeTab, setActiveTab, patients, appointments, resetToSampleData } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users, badge: patients.length },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: appointments.filter(a => a.date === '2026-07-25').length, badgeColor: 'bg-emerald-500' },
    { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
    { id: 'ai', label: 'AI Assistant', icon: Sparkles, highlight: true },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-slate-800 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      
      {/* Top Brand Logo Header */}
      <div>
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5">
                MEDIFLOW <span className="text-brand-400 font-black">AI</span>
              </h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Digital Clinic AI</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1.5">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Main Menu</p>
          
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md shadow-brand-500/20' 
                    : item.highlight
                    ? 'bg-brand-950/60 text-brand-300 hover:bg-brand-900/60 border border-brand-800/50'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-brand-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.highlight && (
                  <span className="px-2 py-0.5 text-[9px] font-extrabold bg-brand-400 text-slate-950 rounded-full animate-pulse uppercase tracking-wider">
                    AI
                  </span>
                )}

                {item.badge !== undefined && (
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full text-white ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info & Landing Page Switch */}
      <div className="p-4 space-y-3 border-t border-slate-800">
        
        {/* Landing Page Quick Link */}
        <button
          type="button"
          onClick={() => setActiveTab('landing')}
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
        >
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-slate-400" />
            <span>Public Landing Page</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        {/* Reset Demo Data Button */}
        <button
          type="button"
          onClick={() => {
            if (confirm("Reset database to initial 20 realistic sample patients, appointments, and prescriptions?")) {
              resetToSampleData();
              alert("Database successfully reset to realistic clinic sample data.");
            }
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-[11px] font-medium text-slate-400 hover:text-amber-300 hover:bg-amber-950/20 rounded-xl transition-all border border-slate-800"
          title="Reset to 20 realistic seed patients"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Demo Database
        </button>

        {/* Version Badge */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-[11px] font-bold text-slate-200">HIPAA Compliant UI</p>
              <p className="text-[9px] text-slate-400">Enterprise Medical v2.4</p>
            </div>
          </div>
        </div>

      </div>

    </aside>
  );
};
