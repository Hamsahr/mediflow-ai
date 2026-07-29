import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { LandingPage } from './components/landing/LandingPage';
import { LoginModal } from './components/auth/LoginModal';
import { DashboardView } from './components/dashboard/DashboardView';
import { PatientsView } from './components/patients/PatientsView';
import { AppointmentsView } from './components/appointments/AppointmentsView';
import { PrescriptionsView } from './components/prescriptions/PrescriptionsView';
import { AiAssistantView } from './components/ai/AiAssistantView';
import { ReportsView } from './components/reports/ReportsView';
import { SettingsView } from './components/settings/SettingsView';

const MainContent = () => {
  const { isAuthenticated, activeTab } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);

  // Unauthenticated / Landing View router
  if (!isAuthenticated) {
    return <LoginModal />;
  }

  if (activeTab === 'landing') {
    return <LandingPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex transition-colors">
      
      {/* Collapsible Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm lg:hidden"
        ></div>
      )}

      {/* Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Workspace Body */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        
        {/* Top Header */}
        <Header 
          onOpenAddPatient={() => setIsAddPatientModalOpen(true)}
          onOpenAddPrescription={() => setIsPrescriptionModalOpen(true)}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* View Router */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView 
              onOpenAddPatient={() => setIsAddPatientModalOpen(true)}
              onOpenAddPrescription={() => setIsPrescriptionModalOpen(true)}
            />
          )}

          {activeTab === 'patients' && (
            <PatientsView 
              isAddModalOpen={isAddPatientModalOpen}
              setIsAddModalOpen={setIsAddPatientModalOpen}
              onOpenAddPrescription={() => setIsPrescriptionModalOpen(true)}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsView 
              isScheduleModalOpen={isScheduleModalOpen}
              setIsScheduleModalOpen={setIsScheduleModalOpen}
            />
          )}

          {activeTab === 'prescriptions' && (
            <PrescriptionsView 
              isCreateModalOpen={isPrescriptionModalOpen}
              setIsCreateModalOpen={setIsPrescriptionModalOpen}
            />
          )}

          {activeTab === 'ai' && (
            <AiAssistantView 
              onOpenAddPrescription={() => setIsPrescriptionModalOpen(true)}
            />
          )}

          {activeTab === 'reports' && <ReportsView />}

          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
