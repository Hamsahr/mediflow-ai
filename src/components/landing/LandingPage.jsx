import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Stethoscope, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, 
  Users, Calendar, FileText, BarChart3, ChevronDown, ChevronUp, Lock, Play
} from 'lucide-react';

export const LandingPage = () => {
  const { login } = useApp();
  const [activeFaq, setActiveFaq] = useState(null);
  const [contactModal, setContactModal] = useState(false);
  const [demoFormSent, setDemoFormSent] = useState(false);

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    setDemoFormSent(true);
    setTimeout(() => {
      setDemoFormSent(false);
      setContactModal(false);
    }, 2500);
  };

  const faqs = [
    {
      q: "Is MediFlow AI intended to replace doctor diagnoses?",
      a: "No. MediFlow AI is strictly a clinical workflow assistant. It summarizes patient records, formats SOAP notes, and drafts prescription reminders to save doctors hours of admin time. Diagnostic and therapeutic decisions remain 100% with the licensed physician."
    },
    {
      q: "Is MediFlow AI HIPAA and GDPR compliant?",
      a: "Yes. MediFlow AI enforces end-to-end encryption for all electronic health records (EHR), strict role-based access control, audit logs, and compliant cloud storage infrastructure."
    },
    {
      q: "Can I customize the digitized prescription letterhead?",
      a: "Absolutely. You can upload your clinic logo, set your medical license number, address, helpline numbers, and digitized signature block for instant PDF printing."
    },
    {
      q: "How does the AI Assistant ground its responses?",
      a: "You can ground the AI by selecting any specific patient record from your practice. The AI automatically analyzes their medical history, known allergies, and active medications to produce safe, personalized SOAP notes."
    },
    {
      q: "Is there a free trial for medical practices?",
      a: "Yes! We offer a 14-day full access trial for clinics and multi-specialty practices with zero credit card required."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-brand-500 selection:text-white overflow-x-hidden">
      
      {/* Top Floating Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                MEDIFLOW <span className="text-brand-400">AI</span>
              </h1>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Digital Clinic Assistant</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#why" className="hover:text-brand-400 transition-colors">Why MediFlow</a>
            <a href="#features" className="hover:text-brand-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-brand-400 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-brand-400 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={() => setContactModal(true)}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 transition-all"
            >
              Book Demo
            </button>
            <button 
              type="button"
              onClick={login}
              className="px-5 py-2 text-xs font-extrabold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 rounded-xl shadow-lg shadow-brand-500/25 transition-all flex items-center gap-1.5"
            >
              <span>Doctor Login</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 lg:px-12 relative">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-brand-500/20 via-sky-500/10 to-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-950/80 border border-brand-500/30 text-brand-300 text-xs font-bold ai-glow">
            <Sparkles className="w-4 h-4 text-brand-400" />
            Next-Gen Enterprise Medical SaaS Platform
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            AI-Powered Clinic <br />
            <span className="bg-gradient-to-r from-brand-400 via-sky-300 to-teal-300 bg-clip-text text-transparent">
              Management Platform
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Manage patients, appointments, prescriptions and clinic operations from one intelligent platform with an AI assistant designed for doctors.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              type="button"
              onClick={login}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition-all group"
            >
              <span>Explore Live Platform MVP</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button 
              type="button"
              onClick={() => setContactModal(true)}
              className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-white font-bold text-sm rounded-2xl border border-slate-700 flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 text-brand-400" />
              Schedule 1-on-1 Demo
            </button>
          </div>

          {/* Key Trust Stats */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-slate-800/80">
            <div>
              <p className="text-2xl font-black text-white">350+</p>
              <p className="text-xs text-slate-400 font-medium">Clinics & Medical Groups</p>
            </div>
            <div>
              <p className="text-2xl font-black text-brand-400">94.2%</p>
              <p className="text-xs text-slate-400 font-medium">Patient Follow-up Rate</p>
            </div>
            <div>
              <p className="text-2xl font-black text-teal-400">2.5 Hours</p>
              <p className="text-xs text-slate-400 font-medium">Saved per Doctor / Day</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">100%</p>
              <p className="text-xs text-slate-400 font-medium">HIPAA Compliant</p>
            </div>
          </div>

          {/* Live Interactive Hero UI Preview Card */}
          <div className="pt-8 max-w-5xl mx-auto">
            <div className="bg-slate-900 rounded-3xl p-3 border border-slate-800 shadow-2xl">
              <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800/80 text-left space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                    <span className="text-xs font-bold text-slate-400 ml-2">MediFlow AI Practice Dashboard</span>
                  </div>
                  <span className="text-xs font-bold text-brand-400">Live Interactive Mock</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <p className="text-slate-400 uppercase text-[10px] font-bold">Active EHR Records</p>
                    <p className="text-xl font-black text-white mt-1">365 Patients</p>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <p className="text-slate-400 uppercase text-[10px] font-bold">Today's Schedule</p>
                    <p className="text-xl font-black text-emerald-400 mt-1">5 Appointments</p>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <p className="text-slate-400 uppercase text-[10px] font-bold">AI SOAP Generator</p>
                    <p className="text-xl font-black text-brand-400 mt-1">Ready (2.5s avg)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* WHY MEDIFLOW AI */}
      <section id="why" className="py-20 px-6 lg:px-12 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-white">Why Healthcare Providers Choose MediFlow AI</h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Built specifically for doctors, clinics, and medical practices seeking seamless operations and intelligent clinical workflow automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-4 hover:border-brand-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Intelligent AI Workflow Helper</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automatically generate SOAP clinical consultation notes, summarize complex patient EHR history, and draft patient-friendly discharge instructions.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-4 hover:border-brand-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Digitized Prescription Printing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate professional digitized Rx letterheads complete with clinic header details, state license number, and digitized doctor signature blocks.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-4 hover:border-brand-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Enterprise Data Security</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Fully HIPAA compliant architecture with encrypted data transmission, role-based security permissions, and audit logs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BREAKDOWN */}
      <section id="features" className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-white">Complete Practice Management Features</h2>
            <p className="text-xs sm:text-sm text-slate-400">Everything your clinic needs to run efficiently from one screen.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <Users className="w-8 h-8 text-brand-400" />
              <h4 className="text-base font-bold text-white">Electronic Health Records (EHR)</h4>
              <p className="text-xs text-slate-400">Complete patient profiles, medical history timelines, allergy alerts, and vitals recording.</p>
            </div>

            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <Calendar className="w-8 h-8 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Calendar & Appointment Scheduling</h4>
              <p className="text-xs text-slate-400">Interactive visual calendar, room allocation, consultation types, and patient status updates.</p>
            </div>

            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <FileText className="w-8 h-8 text-indigo-400" />
              <h4 className="text-base font-bold text-white">Prescription Engine & PDF Export</h4>
              <p className="text-xs text-slate-400">Drug autocomplete, frequency dropdowns, special instructions, and one-click PDF printing.</p>
            </div>

            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <Sparkles className="w-8 h-8 text-amber-400" />
              <h4 className="text-base font-bold text-white">Clinical AI Assistant</h4>
              <p className="text-xs text-slate-400">Doctor-centric AI helper for SOAP notes, clinical summaries, and patient communication.</p>
            </div>

            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <BarChart3 className="w-8 h-8 text-rose-400" />
              <h4 className="text-base font-bold text-white">Practice Reports & Analytics</h4>
              <p className="text-xs text-slate-400">Patient traffic metrics, disease prevalence charts, revenue analytics, and CSV data export.</p>
            </div>

            <div className="p-6 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
              <Lock className="w-8 h-8 text-teal-400" />
              <h4 className="text-base font-bold text-white">Clinic Customization & Security</h4>
              <p className="text-xs text-slate-400">Customize doctor credentials, clinic address, theme modes, and notification preferences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 px-6 lg:px-12 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-white">Simple, Transparent Pricing</h2>
            <p className="text-xs sm:text-sm text-slate-400">No hidden fees. Scale as your practice grows.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Solo Practice</h3>
                <p className="text-3xl font-black text-white">₹1,499 <span className="text-xs text-slate-400 font-medium">/ month</span></p>
                <p className="text-xs text-slate-400">Ideal for individual doctors managing single clinic.</p>
                <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-slate-800">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 500 Active Patients</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Digital Prescription Generator</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> AI Assistant (100 Prompts/mo)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Basic Reports & Analytics</li>
                </ul>
              </div>
              <button type="button" onClick={login} className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl">
                Get Started
              </button>
            </div>

            {/* Professional (Featured) */}
            <div className="bg-gradient-to-b from-brand-900 to-slate-900 p-8 rounded-3xl border-2 border-brand-500 space-y-6 flex flex-col justify-between relative shadow-2xl">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-500 text-white text-[10px] font-black rounded-full uppercase tracking-wider">
                Most Popular
              </span>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Clinical Group</h3>
                <p className="text-3xl font-black text-white">₹3,999 <span className="text-xs text-brand-300 font-medium">/ month</span></p>
                <p className="text-xs text-brand-200">For multi-doctor clinics & growing practices.</p>
                <ul className="space-y-2.5 text-xs text-slate-200 pt-4 border-t border-brand-800">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-400" /> Unlimited Patient Records</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-400" /> Unlimited AI Clinical SOAP Notes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-400" /> Multi-Doctor Scheduling</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-400" /> Custom Prescription Letterheads</li>
                </ul>
              </div>
              <button type="button" onClick={login} className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-brand-500/30">
                Launch Platform
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Hospital & Network</h3>
                <p className="text-3xl font-black text-white">Custom</p>
                <p className="text-xs text-slate-400">Custom EHR integration & dedicated server setup.</p>
                <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-slate-800">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Custom AI Model Tuning</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dedicated Account Manager</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> ABDM & Data Privacy Compliance</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 24/7 Priority Support</li>
                </ul>
              </div>
              <button type="button" onClick={() => setContactModal(true)} className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-6 lg:px-12 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-400">Everything you need to know about MediFlow AI</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
              <button 
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-white hover:text-brand-400 transition-colors"
              >
                <span>{faq.q}</span>
                {activeFaq === idx ? <ChevronUp className="w-4 h-4 text-brand-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 lg:px-12 bg-slate-950 border-t border-slate-800 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Stethoscope className="w-5 h-5 text-brand-400" />
              <span className="text-base font-extrabold text-white">MEDIFLOW AI</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              "Your Intelligent Digital Clinic Assistant" — Empowering healthcare providers with modern clinical SaaS workflows.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider mb-3">Platform Modules</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button type="button" onClick={login} className="hover:text-white text-left">Patient EHR Management</button></li>
              <li><button type="button" onClick={login} className="hover:text-white text-left">Appointments Calendar</button></li>
              <li><button type="button" onClick={login} className="hover:text-white text-left">Prescription Builder</button></li>
              <li><button type="button" onClick={login} className="hover:text-white text-left">AI Clinical Assistant</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider mb-3">Legal & Compliance</h4>
            <ul className="space-y-2 text-slate-400">
              <li><span className="hover:text-white cursor-pointer">ABDM Compliance Statement</span></li>
              <li><span className="hover:text-white cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-white cursor-pointer">Terms of Healthcare Service</span></li>
              <li><span className="hover:text-white cursor-pointer">Clinical AI Disclaimer</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider mb-3">Clinic Contact</h4>
            <p className="text-slate-400">102, 100 Feet Rd, Indiranagar, Bengaluru</p>
            <p className="text-slate-400 mt-1">dr.ananya@mediflow.ai</p>
            <p className="text-brand-400 font-bold mt-2">+91-9876543210</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 MediFlow AI Platform Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-Bit SSL Encrypted Healthcare SaaS</span>
          </div>
        </div>
      </footer>

      {/* DEMO / CONTACT MODAL */}
      {contactModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white">Book a Demo with MediFlow Specialists</h3>
            {demoFormSent ? (
              <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold text-center">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                Demo Request Submitted! A MediFlow clinical specialist will contact you within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Doctor Name *</label>
                  <input type="text" required placeholder="Dr. Jane Smith" className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl outline-none text-white font-medium" />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Clinic / Practice Name *</label>
                  <input type="text" required placeholder="St. Jude Health Clinic" className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl outline-none text-white font-medium" />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Work Email *</label>
                  <input type="email" required placeholder="dr.smith@stjude.org" className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl outline-none text-white font-medium" />
                </div>
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button type="button" onClick={() => setContactModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl">Cancel</button>
                  <button type="submit" className="px-5 py-2 bg-brand-600 text-white font-bold rounded-xl shadow-md">Request Demo</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
