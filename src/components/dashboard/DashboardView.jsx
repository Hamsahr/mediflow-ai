import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, Calendar, IndianRupee, Clock, TrendingUp, Sparkles, 
  CheckCircle2, ChevronRight, Activity, UserPlus, HeartPulse
} from 'lucide-react';

export const DashboardView = ({ onOpenAddPatient }) => {
  const { 
    patients, 
    appointments, 
    reports, 
    doctorProfile, 
    setActiveTab, 
    updateAppointmentStatus, 
    setSelectedPatientForAi,
    setSelectedPatientForDetail
  } = useApp();

  const todayAppointments = appointments.filter(a => a.date === '2026-07-25');

  return (
    <div className="space-y-6 pb-12">
      
      {/* Welcome Banner with AI Sparkle Glow */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-navy-900 to-brand-900 text-white p-6 lg:p-8 shadow-xl border border-slate-800">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-500/20 to-transparent pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-300 text-xs font-bold mb-3 ai-glow">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              AI Clinical Workflow Assistant Active
            </div>
            <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
              Good morning, {doctorProfile.name} 👋
            </h2>
            <p className="text-xs lg:text-sm text-slate-300 mt-1 max-w-xl">
              You have <span className="text-brand-400 font-bold">{todayAppointments.length} appointments</span> scheduled today. Your AI Assistant has analyzed patient charts and prepared clinical briefs.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
            <button 
              type="button"
              onClick={() => setActiveTab('ai')}
              className="px-4 py-2.5 bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/30 flex items-center gap-2 transition-all ai-glow"
            >
              <Sparkles className="w-4 h-4" />
              Launch AI Assistant
            </button>
            <button 
              type="button"
              onClick={onOpenAddPatient}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-2 transition-all"
            >
              <UserPlus className="w-4 h-4 text-brand-400" />
              New Patient
            </button>
          </div>
        </div>
      </div>

      {/* 4 Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Patients */}
        <div 
          onClick={() => setActiveTab('patients')}
          className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Patients</span>
            <div className="w-10 h-10 rounded-2xl bg-brand-50 dark:bg-brand-950/60 flex items-center justify-center text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">{patients.length}</h3>
            <span className="inline-flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              +14% vs last mo
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">12 active realistic patient records</p>
        </div>

        {/* Today's Appointments */}
        <div 
          onClick={() => setActiveTab('appointments')}
          className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Today's Schedule</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">{todayAppointments.length}</h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              {todayAppointments.filter(a => a.status === 'Completed').length} Done
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Next: Arjun Reddy (10:15 AM)</p>
        </div>

        {/* Revenue */}
        <div 
          onClick={() => setActiveTab('reports')}
          className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Monthly Billing</span>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">{reports.metrics.monthlyRevenue}</h3>
            <span className="inline-flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              +16.2%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">July Practice Revenue</p>
        </div>

        {/* Pending Follow-ups */}
        <div 
          onClick={() => setActiveTab('patients')}
          className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Follow-up Compliance</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">{reports.metrics.followUpRate}</h3>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">High Adherence</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">12 patients due this week</p>
        </div>

      </div>

      {/* Main Grid: Schedule & Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Today's Appointments Timeline (2 Cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  Today's Patient Consultations
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Friday, July 25, 2026 • Live Clinic Timeline</p>
              </div>
              <button 
                type="button"
                onClick={() => setActiveTab('appointments')}
                className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
              >
                Full Calendar
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {todayAppointments.map((apt) => (
                <div 
                  key={apt.id}
                  className="p-4 bg-slate-50 dark:bg-slate-800/60 hover:bg-brand-50/40 dark:hover:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="px-3 py-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-center min-w-[70px]">
                      <p className="text-xs font-black text-brand-600 dark:text-brand-400">{apt.time}</p>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase">{apt.type}</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 
                          onClick={() => {
                            const p = patients.find(pt => pt.name === apt.patientName);
                            if (p) setSelectedPatientForDetail(p);
                            setActiveTab('patients');
                          }}
                          className="text-sm font-bold text-slate-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer transition-colors"
                        >
                          {apt.patientName}
                        </h4>
                        <span className="text-xs text-slate-400">• {apt.patientId}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{apt.reason}</p>
                      <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                        {apt.room}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:self-center">
                    {apt.status === 'Completed' ? (
                      <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed
                      </span>
                    ) : (
                      <>
                        <button 
                          type="button"
                          onClick={() => {
                            setSelectedPatientForAi(patients.find(p => p.name === apt.patientName));
                            setActiveTab('ai');
                          }}
                          className="px-3 py-1.5 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 hover:bg-brand-100 text-xs font-bold rounded-xl border border-brand-200 dark:border-brand-800 flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          AI Assist
                        </button>
                        <button 
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                          className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-sm"
                        >
                          Mark Done
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Patient Visual Trends */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  Monthly Consultation Growth
                </h3>
                <p className="text-xs text-slate-500">Patient visits trajectory over last 6 months</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                +14% mo/mo
              </span>
            </div>

            {/* Custom SVG Bar Chart */}
            <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2">
              {reports.monthlyPatients.map((m, idx) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    {m.count}
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-2xl h-36 flex items-end p-1">
                    <div 
                      className={`w-full rounded-xl transition-all duration-500 group-hover:brightness-110 ${
                        idx === reports.monthlyPatients.length - 1
                          ? 'bg-gradient-to-t from-brand-600 to-sky-400 shadow-md shadow-brand-500/30'
                          : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                      style={{ height: `${(m.count / 400) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{m.month}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: AI Quick Widget & Clinical Conditions */}
        <div className="space-y-6">
          
          {/* Quick AI Clinical Assistant Widget */}
          <div className="bg-gradient-to-b from-slate-900 to-navy-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold tracking-tight">AI Clinical Helper</h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Ready
              </span>
            </div>

            <p className="text-xs text-slate-300 mb-4">
              Ask AI to generate SOAP notes, summarize patient records, or draft follow-up reminders.
            </p>

            {/* Quick Action Pills */}
            <div className="space-y-2 mb-4">
              <button 
                type="button"
                onClick={() => setActiveTab('ai')}
                className="w-full text-left p-2.5 bg-slate-800/80 hover:bg-brand-900/40 rounded-xl border border-slate-700/60 text-xs font-medium text-slate-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <span>"Summarize today's consultations"</span>
                <ChevronRight className="w-3.5 h-3.5 text-brand-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                type="button"
                onClick={() => setActiveTab('ai')}
                className="w-full text-left p-2.5 bg-slate-800/80 hover:bg-brand-900/40 rounded-xl border border-slate-700/60 text-xs font-medium text-slate-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <span>"Draft diabetes discharge plan"</span>
                <ChevronRight className="w-3.5 h-3.5 text-brand-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                type="button"
                onClick={() => setActiveTab('ai')}
                className="w-full text-left p-2.5 bg-slate-800/80 hover:bg-brand-900/40 rounded-xl border border-slate-700/60 text-xs font-medium text-slate-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <span>"Explain hypertension simply"</span>
                <ChevronRight className="w-3.5 h-3.5 text-brand-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <button 
              type="button"
              onClick={() => setActiveTab('ai')}
              className="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 transition-all"
            >
              Open AI Chat Studio
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Top Clinical Conditions Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-rose-500" />
              Top Clinical Conditions
            </h3>
            
            <div className="space-y-3">
              {reports.commonDiseases.map((d) => (
                <div key={d.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-slate-700 dark:text-slate-300">{d.name}</span>
                    <span className="font-semibold text-slate-500">{d.count} patients ({d.percentage}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${d.percentage * 2.5}%`, backgroundColor: d.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
