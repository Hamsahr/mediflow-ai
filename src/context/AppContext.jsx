import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PATIENTS, INITIAL_APPOINTMENTS, INITIAL_PRESCRIPTIONS, MOCK_REPORTS, INITIAL_CHAT_SESSIONS, DOCTOR_PROFILE_DATA } from '../constants/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // LocalStorage initialization helper with Indian data migration check
  const loadInitial = (key, fallback) => {
    try {
      const saved = localStorage.getItem(`mediflow_${key}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Force refresh to Indian dataset if legacy foreign data is found in localStorage
        if (key === 'doctorProfile' && (parsed.name?.includes('Sarah Jenkins') || !parsed.name)) return fallback;
        if (key === 'patients' && (parsed[0]?.name === 'Eleanor Vance' || parsed.length > 12)) return fallback;
        if (key === 'appointments' && parsed[0]?.doctorName?.includes('Sarah Jenkins')) return fallback;
        if (key === 'prescriptions' && parsed[0]?.doctorName?.includes('Sarah Jenkins')) return fallback;
        if (key === 'chatSessions' && (parsed[0]?.messages?.[0]?.content?.includes('Sarah') || parsed[0]?.title?.includes('Eleanor'))) return fallback;
        return parsed;
      }
      return fallback;
    } catch (e) {
      console.error(`Failed to load ${key} from localStorage:`, e);
      return fallback;
    }
  };

  const [patients, setPatients] = useState(() => loadInitial('patients', INITIAL_PATIENTS));
  const [appointments, setAppointments] = useState(() => loadInitial('appointments', INITIAL_APPOINTMENTS));
  const [prescriptions, setPrescriptions] = useState(() => loadInitial('prescriptions', INITIAL_PRESCRIPTIONS));
  const [chatSessions, setChatSessions] = useState(() => loadInitial('chatSessions', INITIAL_CHAT_SESSIONS));
  const [activeSessionId, setActiveSessionId] = useState(() => chatSessions[0]?.id || 'session-1');
  const [rxPrefill, setRxPrefill] = useState(null);
  
  const [doctorProfile, setDoctorProfile] = useState(() => loadInitial('doctorProfile', DOCTOR_PROFILE_DATA));

  const [isAuthenticated, setIsAuthenticated] = useState(() => loadInitial('auth', true));
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'patients', 'appointments', 'prescriptions', 'ai', 'reports', 'settings'
  const [selectedPatientForAi, setSelectedPatientForAi] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedPatientForDetail, setSelectedPatientForDetail] = useState(null);
  
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Lab Results Ready", desc: "Arjun Reddy (PT-1003) Fasting Blood Sugar reports available.", time: "10m ago", read: false },
    { id: 2, title: "Appointment Update", desc: "Rahul Sharma checked in at Reception.", time: "25m ago", read: false },
    { id: 3, title: "AI Assistant Insight", desc: "4 patients due for hypertension & diabetic follow-up.", time: "1h ago", read: true }
  ]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('mediflow_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('mediflow_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('mediflow_prescriptions', JSON.stringify(prescriptions));
  }, [prescriptions]);

  useEffect(() => {
    localStorage.setItem('mediflow_chatSessions', JSON.stringify(chatSessions));
  }, [chatSessions]);

  useEffect(() => {
    localStorage.setItem('mediflow_doctorProfile', JSON.stringify(doctorProfile));
  }, [doctorProfile]);

  useEffect(() => {
    localStorage.setItem('mediflow_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  // Dark mode toggling
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Chat Session Actions
  const createNewChatSession = (patient = null) => {
    const newId = `session-${Date.now()}`;
    const newSession = {
      id: newId,
      title: patient ? `${patient.name} (${patient.id})` : `Clinical Chat ${chatSessions.length + 1}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      patientId: patient?.id || null,
      messages: [
        {
          id: 1,
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: `Hello Dr. ${doctorProfile.name.split(' ')[1] || 'Doctor'}. ${
            patient ? `I have loaded clinical context for **${patient.name} (${patient.id})**.` : "How can I assist your clinical workflow today?"
          }`,
          patientContext: patient ? `${patient.name} (${patient.id})` : null
        }
      ]
    };
    setChatSessions([newSession, ...chatSessions]);
    setActiveSessionId(newId);
    return newSession;
  };

  const deleteChatSession = (id) => {
    const filtered = chatSessions.filter(s => s.id !== id);
    setChatSessions(filtered);
    if (activeSessionId === id && filtered.length > 0) {
      setActiveSessionId(filtered[0].id);
    }
  };

  const updateSessionMessages = (sessionId, updatedMessages) => {
    setChatSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        // Derive session title if generic
        let title = s.title;
        if (updatedMessages.length > 1 && s.title.startsWith("Clinical Chat")) {
          const firstUserMsg = updatedMessages.find(m => m.sender === 'user');
          if (firstUserMsg) {
            title = firstUserMsg.content.slice(0, 32) + "...";
          }
        }
        return { ...s, title, messages: updatedMessages };
      }
      return s;
    }));
  };

  // CRUD Actions - Patients
  const addPatient = (newPt) => {
    const generatedId = `PT-${1000 + patients.length + 1}`;
    const patientObj = {
      id: generatedId,
      status: 'Active',
      lastVisit: new Date().toISOString().split('T')[0],
      vitals: newPt.vitals || { bp: "120/80 mmHg", pulse: "72 bpm", temp: "98.6 °F", weight: "70 kg", height: "170 cm", bmi: "24.2", oxygen: "98%" },
      medicalHistory: typeof newPt.medicalHistory === 'string' ? newPt.medicalHistory.split(',').map(s=>s.trim()) : (newPt.medicalHistory || []),
      allergies: typeof newPt.allergies === 'string' ? newPt.allergies.split(',').map(s=>s.trim()) : (newPt.allergies || ["None known"]),
      currentMedications: typeof newPt.currentMedications === 'string' ? newPt.currentMedications.split(',').map(s=>s.trim()) : (newPt.currentMedications || []),
      ...newPt
    };
    setPatients([patientObj, ...patients]);
    return patientObj;
  };

  const updatePatient = (id, updatedFields) => {
    setPatients(patients.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deletePatient = (id) => {
    setPatients(patients.filter(p => p.id !== id));
    if (selectedPatientForDetail?.id === id) setSelectedPatientForDetail(null);
  };

  // CRUD Actions - Appointments
  const addAppointment = (newApt) => {
    const generatedId = `APT-${800 + appointments.length + 1}`;
    const aptObj = {
      id: generatedId,
      status: 'Confirmed',
      doctorName: doctorProfile.name,
      room: 'Examination Room 1',
      ...newApt
    };
    setAppointments([aptObj, ...appointments]);
    return aptObj;
  };

  const updateAppointmentStatus = (id, status) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
  };

  const deleteAppointment = (id) => {
    setAppointments(appointments.filter(a => a.id !== id));
  };

  // CRUD Actions - Prescriptions
  const addPrescription = (newRx) => {
    const generatedId = `RX-${9000 + prescriptions.length + 1}`;
    const rxObj = {
      id: generatedId,
      date: new Date().toISOString().split('T')[0],
      doctorName: doctorProfile.name,
      clinicName: doctorProfile.clinicName,
      clinicAddress: doctorProfile.clinicAddress,
      clinicPhone: doctorProfile.phone,
      licenseNo: doctorProfile.licenseNo,
      ...newRx
    };
    setPrescriptions([rxObj, ...prescriptions]);
    return rxObj;
  };

  // Reset to seed data
  const resetToSampleData = () => {
    setPatients(INITIAL_PATIENTS);
    setAppointments(INITIAL_APPOINTMENTS);
    setPrescriptions(INITIAL_PRESCRIPTIONS);
    setChatSessions(INITIAL_CHAT_SESSIONS);
    setActiveSessionId(INITIAL_CHAT_SESSIONS[0].id);
    localStorage.clear();
  };

  const login = () => {
    setIsAuthenticated(true);
    setActiveTab('dashboard');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setActiveTab('landing');
  };

  return (
    <AppContext.Provider value={{
      patients,
      appointments,
      prescriptions,
      chatSessions,
      activeSessionId,
      setActiveSessionId,
      createNewChatSession,
      deleteChatSession,
      updateSessionMessages,
      rxPrefill,
      setRxPrefill,
      doctorProfile,
      setDoctorProfile,
      isAuthenticated,
      activeTab,
      setActiveTab,
      selectedPatientForAi,
      setSelectedPatientForAi,
      selectedPatientForDetail,
      setSelectedPatientForDetail,
      isDarkMode,
      setIsDarkMode,
      notifications,
      setNotifications,
      reports: MOCK_REPORTS,
      addPatient,
      updatePatient,
      deletePatient,
      addAppointment,
      updateAppointmentStatus,
      deleteAppointment,
      addPrescription,
      resetToSampleData,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

