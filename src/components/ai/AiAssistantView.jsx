import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { AI_PROMPT_PRESETS } from '../../constants/mockData';
import { 
  Sparkles, Bot, User, Send, Copy, Check, Plus, Trash2, 
  Stethoscope, ShieldAlert, MessageSquare, Search, RefreshCw
} from 'lucide-react';

export const AiAssistantView = ({ onOpenAddPrescription }) => {
  const { 
    patients, 
    selectedPatientForAi, 
    setSelectedPatientForAi, 
    doctorProfile, 
    chatSessions, 
    activeSessionId, 
    setActiveSessionId, 
    createNewChatSession, 
    deleteChatSession, 
    updateSessionMessages,
    setRxPrefill,
    setActiveTab
  } = useApp();

  const [activePatient, setActivePatient] = useState(selectedPatientForAi || null);
  const [promptInput, setPromptInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [historySearch, setHistorySearch] = useState('');

  const chatEndRef = useRef(null);

  // Sync selected patient context
  useEffect(() => {
    if (selectedPatientForAi) {
      setActivePatient(selectedPatientForAi);
    }
  }, [selectedPatientForAi]);

  // Current active session
  const currentSession = chatSessions.find(s => s.id === activeSessionId) || chatSessions[0];
  const messages = currentSession?.messages || [];

  // Scroll to bottom on message update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText, isGenerating]);

  const handleSelectSession = (sessionId) => {
    setActiveSessionId(sessionId);
    const sess = chatSessions.find(s => s.id === sessionId);
    if (sess?.patientId) {
      const p = patients.find(pt => pt.id === sess.patientId);
      if (p) {
        setActivePatient(p);
        setSelectedPatientForAi(p);
      }
    }
  };

  const handleNewChat = () => {
    createNewChatSession(activePatient);
    setStreamingText('');
  };

  const handleSendPrompt = (promptText) => {
    const textToSend = promptText || promptInput;
    if (!textToSend.trim() || isGenerating) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: textToSend,
      patientContext: activePatient ? `${activePatient.name} (${activePatient.id})` : null
    };

    const updatedWithUser = [...messages, userMsg];
    updateSessionMessages(activeSessionId, updatedWithUser);
    setPromptInput('');
    setIsGenerating(true);
    setStreamingText('');

    // Generate response grounded in context
    setTimeout(() => {
      let fullResponse = "";
      const lower = textToSend.toLowerCase();

      if (activePatient) {
        if (lower.includes("history") || lower.includes("summarize") || lower.includes("ehr") || lower.includes("deep dive")) {
          fullResponse = `### Clinical EHR Summary for ${activePatient.name} (${activePatient.id})
- **Demographics:** ${activePatient.age} yrs, ${activePatient.gender} | **Blood Group:** ${activePatient.bloodGroup}
- **Primary History:** ${Array.isArray(activePatient.medicalHistory) ? activePatient.medicalHistory.join(', ') : activePatient.medicalHistory}
- **Known Allergies:** ${Array.isArray(activePatient.allergies) ? activePatient.allergies.join(', ') : activePatient.allergies}
- **Current Regimen:** ${Array.isArray(activePatient.currentMedications) ? activePatient.currentMedications.join(', ') : activePatient.currentMedications}
- **Latest Vitals (${activePatient.lastVisit}):** BP: ${activePatient.vitals?.bp || '120/80'}, Pulse: ${activePatient.vitals?.pulse || '72 bpm'}, Temp: ${activePatient.vitals?.temp || '98.6°F'}, SpO2: ${activePatient.vitals?.oxygen || '98%'}

**Clinical Insight:** Patient compliance is high. Regular monitoring recommended.`;
        } else if (lower.includes("discharge") || lower.includes("instruction") || lower.includes("patient-friendly")) {
          fullResponse = `### Patient Care & Discharge Instructions for ${activePatient.name}

Dear ${activePatient.name},
Here is your personalized health guidance following your consultation:

1. **Medication Schedule:** Continue taking your prescribed medications (${Array.isArray(activePatient.currentMedications) ? activePatient.currentMedications[0] : activePatient.currentMedications}) as directed.
2. **Dietary Guidelines:** Maintain low sodium intake (< 2,000 mg/day) and stay hydrated with 2.5L of water daily.
3. **Daily Monitoring:** Record your blood pressure every morning before breakfast.
4. **Warning Symptoms:** Contact clinic immediately if you experience severe dizziness or shortness of breath.

*Recommended Follow-up:* 4 Weeks.`;
        } else if (lower.includes("soap") || lower.includes("note")) {
          fullResponse = `### SOAP Clinical Consultation Note
**Patient:** ${activePatient.name} (${activePatient.id}) | **Date:** 2026-07-25

**S (Subjective):** Patient presents for routine review. Reports stable progress with no acute distress.
**O (Objective):** Alert x 3. Vitals: BP: ${activePatient.vitals?.bp || '124/80'}, Pulse: ${activePatient.vitals?.pulse || '72 bpm'}, Temp: ${activePatient.vitals?.temp || '98.6°F'}, SpO2: ${activePatient.vitals?.oxygen || '98%'}. Cardiopulmonary exam normal.
**A (Assessment):** ${Array.isArray(activePatient.medicalHistory) ? activePatient.medicalHistory[0] : activePatient.medicalHistory} - Stable.
**P (Plan):** Re-fill current medications for 30 days. Maintain lifestyle modification. Follow-up in 30 days.`;
        } else {
          fullResponse = `### Clinical Workflow Assistance Grounded on ${activePatient.name}
Based on ${activePatient.name}'s medical profile (${activePatient.medicalHistory}):

1. **Interoperability Check:** No acute drug interactions detected in active regimen (${activePatient.currentMedications}).
2. **Allergy Flag:** Note known allergy to ${activePatient.allergies}.
3. **Suggested Action:** Proceed with routine lab screening and prescription renewal.`;
        }
      } else {
        if (lower.includes("today's consultations") || lower.includes("today") || lower.includes("overview")) {
          fullResponse = `### Executive Summary of Today's Consultations (July 25, 2026)

- **Total Scheduled:** 6 Consultations
- **Completed:** 1 (Rahul Sharma - BP check)
- **Active / Next:** Arjun Reddy (10:15 AM - Fasting Blood Sugar review)
- **High-Priority Cases:**
  1. Arjun Reddy - Fasting Blood Sugar 142 mg/dL (Metformin review).
  2. Rohan Patel - Lipid profile & Liver Function Test review.
  3. Vikram Singh - Post-cardiac stent routine ECG check.

**Clinical Recommendation:** Attach lab results prior to morning consultations.`;
        } else if (lower.includes("hypertension") || lower.includes("explain")) {
          fullResponse = `### Patient-Friendly Explanation: High Blood Pressure (Hypertension)

**What is High Blood Pressure?**
Imagine your blood vessels as garden hoses. Blood pressure is the force of blood pushing against the inner walls of those hoses. When pressure stays high over time, your heart works much harder.

**Key Management Steps:**
1. **Reduce Sodium:** Limit processed foods and extra salt.
2. **Regular Movement:** 30 minutes of moderate activity 5 days a week.
3. **Medication Adherence:** Take your prescribed pill at the same time every morning.`;
        } else {
          fullResponse = `### MediFlow AI Clinical Helper Output
Here is the generated workflow note for your query:

- **Clinical Assessment:** Documented clinical summary & observations.
- **Provider Action Item:** Prepared follow-up care instructions and lab orders.
- **Next Steps:** Review patient chart prior to final authorization.`;
        }
      }

      // Live typing animation effect
      let charIdx = 0;
      const interval = setInterval(() => {
        charIdx += 4;
        if (charIdx >= fullResponse.length) {
          clearInterval(interval);
          setStreamingText('');
          setIsGenerating(false);
          const aiMsg = {
            id: Date.now() + 1,
            sender: 'ai',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            content: fullResponse,
            patientContext: activePatient ? activePatient.name : null
          };
          updateSessionMessages(activeSessionId, [...updatedWithUser, aiMsg]);
        } else {
          setStreamingText(fullResponse.slice(0, charIdx));
        }
      }, 15);

    }, 400);
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleInsertIntoRx = (content) => {
    setRxPrefill({
      patientId: activePatient?.id || patients[0]?.id,
      symptoms: activePatient ? `Follow-up for ${activePatient.name}. History of ${Array.isArray(activePatient.medicalHistory) ? activePatient.medicalHistory.join(', ') : activePatient.medicalHistory}.` : 'Routine consultation',
      diagnosis: content.includes('SOAP') || content.includes('Assessment') ? 'Clinical Follow-up & Evaluation' : 'Routine Clinical Review',
      instructions: 'Take prescribed medications as instructed. Maintain home monitoring log.'
    });
    setActiveTab('prescriptions');
    onOpenAddPrescription();
  };

  const filteredSessions = chatSessions.filter(s => 
    s.title.toLowerCase().includes(historySearch.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      
      {/* MEDICAL DISCLAIMER BANNER */}
      <div className="bg-amber-50 dark:bg-amber-950/60 border-2 border-amber-300 dark:border-amber-700/60 rounded-3xl p-4 flex items-start gap-3 shadow-sm">
        <ShieldAlert className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-black text-amber-900 dark:text-amber-300 uppercase tracking-wider">
            CLINICAL WORKFLOW ASSISTANT DISCLAIMER
          </h4>
          <p className="text-xs font-medium text-amber-800 dark:text-amber-400 mt-0.5 leading-relaxed">
            "AI-generated content is for clinical workflow assistance only. Medical decisions remain the responsibility of the licensed healthcare professional."
          </p>
        </div>
      </div>

      {/* CHATGPT STYLE MAIN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[720px]">
        
        {/* LEFT SIDEBAR: Conversation History & Context Filter (4 Cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 flex flex-col justify-between h-full overflow-hidden">
          
          <div className="space-y-4 flex-1 flex flex-col min-h-0">
            
            {/* New Chat Button & Context Dropdown */}
            <div className="space-y-3 shrink-0">
              <button 
                type="button"
                onClick={handleNewChat}
                className="w-full py-3 px-4 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-brand-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4" />
                Start New Chat Session
              </button>

              {/* Patient Grounding Filter */}
              <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-1.5">
                <label className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-600" />
                  EHR Grounding Context
                </label>
                <select 
                  value={activePatient ? activePatient.id : ''}
                  onChange={(e) => {
                    const found = patients.find(p => p.id === e.target.value);
                    setActivePatient(found || null);
                    setSelectedPatientForAi(found || null);
                  }}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                >
                  <option value="">No Grounding (General Practice)</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id}) - {p.bloodGroup}</option>
                  ))}
                </select>
                {activePatient && (
                  <p className="text-[10px] text-brand-600 dark:text-brand-400 font-bold truncate">
                    Grounded: {activePatient.name} ({activePatient.id})
                  </p>
                )}
              </div>
            </div>

            {/* Conversation History List Header */}
            <div className="shrink-0 flex items-center justify-between pt-2">
              <h3 className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Chat History ({chatSessions.length})
              </h3>
            </div>

            {/* History Search Box */}
            <div className="relative shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input 
                type="text" 
                placeholder="Search history..."
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            {/* Scrollable Session List */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {filteredSessions.map((session) => {
                const isActive = session.id === activeSessionId;
                return (
                  <div 
                    key={session.id}
                    onClick={() => handleSelectSession(session.id)}
                    className={`group p-3 rounded-2xl transition-all cursor-pointer border flex items-center justify-between gap-2 ${
                      isActive 
                        ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-300 dark:border-brand-800 text-brand-900 dark:text-brand-100 shadow-sm'
                        : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-700/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold truncate group-hover:text-brand-600 transition-colors">
                        {session.title}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{session.date} • {session.messages.length} msgs</p>
                    </div>

                    {chatSessions.length > 1 && (
                      <button 
                        type="button"
                        onClick={(e) => { e.stopPropagation(); deleteChatSession(session.id); }}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete chat"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

          {/* Preset Suggestions Collapsible Grid */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 shrink-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Suggested Prompt Presets</p>
            <div className="grid grid-cols-2 gap-1.5">
              {AI_PROMPT_PRESETS.slice(0, 4).map((p, i) => (
                <button 
                  key={i}
                  type="button"
                  onClick={() => handleSendPrompt(p.prompt)}
                  className="p-2 bg-slate-50 hover:bg-brand-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-xl border border-slate-200 dark:border-slate-700 text-left transition-all"
                >
                  <p className="text-[10px] font-bold text-slate-800 dark:text-slate-200 truncate">{p.category}</p>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT AREA: ChatGPT Chat Window (8 Cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full overflow-hidden">
          
          {/* Header */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  {currentSession?.title || "Clinical Assistant"}
                  {activePatient && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
                      Grounded: {activePatient.name}
                    </span>
                  )}
                </h3>
                <p className="text-[11px] text-slate-500">ChatGPT-Style Clinical Workflow & Note Assistant</p>
              </div>
            </div>

            <button 
              type="button"
              onClick={handleNewChat}
              className="p-2 text-slate-400 hover:text-brand-600 rounded-xl"
              title="Reset Chat"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Message Stream */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            
            {messages.map((m) => (
              <div 
                key={m.id} 
                className={`flex gap-3 max-w-3xl ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 ${
                  m.sender === 'user' 
                    ? 'bg-slate-800 dark:bg-slate-700' 
                    : 'bg-brand-600 shadow-md shadow-brand-500/20'
                }`}>
                  {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`rounded-2xl p-4 text-xs space-y-3 ${
                  m.sender === 'user'
                    ? 'bg-slate-900 text-white rounded-tr-none shadow-md'
                    : 'bg-slate-50 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/70 rounded-tl-none shadow-sm'
                }`}>
                  {m.patientContext && (
                    <div className="text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider border-b border-brand-200 dark:border-brand-800/50 pb-1">
                      Context: {m.patientContext}
                    </div>
                  )}

                  <div className="whitespace-pre-wrap font-sans leading-relaxed text-xs">
                    {m.content}
                  </div>

                  {m.sender === 'ai' && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2 flex-wrap">
                      <button 
                        type="button"
                        onClick={() => handleCopy(m.id, m.content)}
                        className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold text-[10px] text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-1"
                      >
                        {copiedId === m.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        {copiedId === m.id ? "Copied" : "Copy Output"}
                      </button>

                      <button 
                        type="button"
                        onClick={() => handleInsertIntoRx(m.content)}
                        className="px-2.5 py-1 bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 rounded-lg font-bold text-[10px] text-brand-600 dark:text-brand-400 hover:bg-brand-100 flex items-center gap-1"
                      >
                        <Stethoscope className="w-3 h-3" />
                        Insert into Prescription
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* LIVE STREAMING TYPING ANIMATION */}
            {isGenerating && (
              <div className="flex gap-3 max-w-2xl">
                <div className="w-8 h-8 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-2 flex-1">
                  {streamingText ? (
                    <div className="whitespace-pre-wrap font-sans leading-relaxed text-xs text-slate-900 dark:text-white">
                      {streamingText}
                      <span className="inline-block w-2 h-4 bg-brand-500 ml-1 animate-pulse"></span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold">
                      <div className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                      <span>Analyzing medical history & generating clinical note...</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompt Pills Bar above Input */}
          <div className="px-4 py-2 bg-slate-50/50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 overflow-x-auto flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">Prompts:</span>
            {AI_PROMPT_PRESETS.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendPrompt(p.prompt)}
                className="px-2.5 py-1 text-[11px] font-semibold bg-white dark:bg-slate-800 hover:bg-brand-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap"
              >
                {p.category}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendPrompt(); }}
              className="flex items-center gap-2"
            >
              <input 
                type="text" 
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder={activePatient ? `Ask AI about ${activePatient.name}'s care plan or SOAP note...` : "Type a clinical prompt (e.g. Summarize today's consultations)..."}
                className="flex-1 py-3 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-brand-500 text-xs font-medium text-slate-900 dark:text-white"
              />
              <button 
                type="submit" 
                disabled={!promptInput.trim() || isGenerating}
                className="py-3 px-5 bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white font-bold rounded-xl shadow-md flex items-center gap-2 text-xs transition-all shrink-0"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};
