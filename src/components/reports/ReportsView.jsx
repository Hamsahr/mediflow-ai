import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart3, TrendingUp, IndianRupee, Download, Award, HeartPulse
} from 'lucide-react';

export const ReportsView = () => {
  const { reports, patients } = useApp();

  const exportCsv = () => {
    let csvContent = "data:text/csv;charset=utf-8,Patient ID,Name,Age,Gender,Blood Group,Last Visit,Diagnosis\n";
    patients.forEach(p => {
      csvContent += `${p.id},"${p.name}",${p.age},${p.gender},${p.bloodGroup},${p.lastVisit},"${Array.isArray(p.medicalHistory) ? p.medicalHistory[0] : p.medicalHistory}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `mediflow_clinic_analytics_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            Clinic Analytics & Operational Insights
          </h2>
          <p className="text-xs text-slate-500">Track practice growth, patient demographics, revenue stream, and follow-up compliance</p>
        </div>

        <button 
          type="button"
          onClick={exportCsv}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Download className="w-4 h-4 text-brand-400" />
          Export Report CSV
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Patients Managed</p>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">{reports.metrics.totalPatients}</h3>
          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3.5 h-3.5" /> +14% growth
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Monthly Revenue</p>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">{reports.metrics.monthlyRevenue}</h3>
          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3.5 h-3.5" /> +16.2% vs June
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Follow-up Compliance</p>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">{reports.metrics.followUpRate}</h3>
          <p className="text-xs font-semibold text-slate-400 mt-1">Target: &gt; 90%</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Satisfaction</p>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">{reports.metrics.patientSatisfaction}</h3>
          <p className="text-xs font-bold text-amber-500 flex items-center gap-1 mt-1">
            <Award className="w-3.5 h-3.5" /> Verified Clinic Rating
          </p>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revenue Growth Stream */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-emerald-600" />
                Monthly Clinic Billing (₹ INR)
              </h3>
              <p className="text-xs text-slate-500">6-Month billing trends</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              +₹1,85,000 Total
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6">
            {reports.revenueData.map((r, idx) => (
              <div key={r.month} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  ₹{(r.revenue / 1000).toFixed(0)}k
                </span>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-2xl h-40 flex items-end p-1">
                  <div 
                    className={`w-full rounded-xl transition-all duration-500 ${
                      idx === reports.revenueData.length - 1
                        ? 'bg-gradient-to-t from-emerald-600 to-teal-400 shadow-md shadow-emerald-500/20'
                        : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                    style={{ height: `${(r.revenue / 200000) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{r.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Common Diseases & Diagnoses Breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-rose-500" />
            Top Clinical Diagnoses Prevalence
          </h3>

          <div className="space-y-4 pt-2">
            {reports.commonDiseases.map((d) => (
              <div key={d.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{d.name}</span>
                  <span className="font-semibold text-slate-500">{d.count} patients ({d.percentage}%)</span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${d.percentage * 2.5}%`, backgroundColor: d.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
