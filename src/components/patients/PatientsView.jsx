import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, Search, Plus, Eye, Edit2, Trash2, X, 
  Stethoscope, Sparkles, HeartPulse, AlertTriangle, Pill, ChevronLeft, ChevronRight, Activity
} from 'lucide-react';

export const PatientsView = ({ isAddModalOpen, setIsAddModalOpen, onOpenAddPrescription }) => {
  const { patients, addPatient, updatePatient, deletePatient, setSelectedPatientForAi, setActiveTab } = useApp();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [bloodFilter, setBloodFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Selected patient for detail drawer
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [editingPatient, setEditingPatient] = useState(null);

  // New Patient Form State
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'Female', phone: '', email: '',
    bloodGroup: 'O+', medicalHistory: '', allergies: '', currentMedications: '', emergencyContact: ''
  });

  // Filter Patients
  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.phone.includes(searchTerm);
    const matchesGender = genderFilter === 'All' || p.gender === genderFilter;
    const matchesBlood = bloodFilter === 'All' || p.bloodGroup === bloodFilter;
    return matchesSearch && matchesGender && matchesBlood;
  });

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const paginatedPatients = filteredPatients.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const created = addPatient(formData);
    setIsAddModalOpen(false);
    setFormData({ name: '', age: '', gender: 'Female', phone: '', email: '', bloodGroup: 'O+', medicalHistory: '', allergies: '', currentMedications: '', emergencyContact: '' });
    setSelectedPatient(created);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updatePatient(editingPatient.id, editingPatient);
    setEditingPatient(null);
    setSelectedPatient(editingPatient);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Header & Search / Filter Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-brand-600 dark:text-brand-400" />
              Patient Electronic Health Records ({patients.length})
            </h2>
            <p className="text-xs text-slate-500">12 pre-populated realistic Indian patient records with full vitals and history</p>
          </div>

          <button 
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add New Patient
          </button>
        </div>

        {/* Filters Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input 
              type="text" 
              placeholder="Search by name, ID, email, or phone..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-slate-900 dark:text-white"
            />
          </div>

          {/* Gender Filter */}
          <select 
            value={genderFilter}
            onChange={(e) => { setGenderFilter(e.target.value); setCurrentPage(1); }}
            className="py-2 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-slate-900 dark:text-white font-medium"
          >
            <option value="All">All Genders</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>

          {/* Blood Group Filter */}
          <select 
            value={bloodFilter}
            onChange={(e) => { setBloodFilter(e.target.value); setCurrentPage(1); }}
            className="py-2 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-slate-900 dark:text-white font-medium"
          >
            <option value="All">All Blood Groups</option>
            <option value="O+">O+</option>
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="AB+">AB+</option>
            <option value="O-">O-</option>
            <option value="A-">A-</option>
            <option value="B-">B-</option>
            <option value="AB-">AB-</option>
          </select>

        </div>
      </div>

      {/* Patient Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-6">Patient Info</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Blood</th>
                <th className="py-3.5 px-4">Primary Condition</th>
                <th className="py-3.5 px-4">Last Visit</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
              {paginatedPatients.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">
                    No matching patient records found.
                  </td>
                </tr>
              ) : (
                paginatedPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    
                    {/* Patient Name & Age/Gender */}
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 font-bold flex items-center justify-center text-xs">
                          {p.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <p 
                            onClick={() => setSelectedPatient(p)}
                            className="font-bold text-slate-900 dark:text-white hover:text-brand-600 cursor-pointer transition-colors"
                          >
                            {p.name}
                          </p>
                          <p className="text-[11px] text-slate-400">{p.id} • {p.age} yrs • {p.gender}</p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-800 dark:text-slate-200">{p.phone}</p>
                      <p className="text-[11px] text-slate-400">{p.email}</p>
                    </td>

                    {/* Blood Group */}
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                        {p.bloodGroup}
                      </span>
                    </td>

                    {/* Primary Condition */}
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-800 dark:text-slate-200">
                        {Array.isArray(p.medicalHistory) ? p.medicalHistory[0] || 'Routine Checkup' : p.medicalHistory}
                      </p>
                      {p.allergies && p.allergies.length > 0 && p.allergies[0] !== "None known" && (
                        <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1 mt-0.5">
                          <AlertTriangle className="w-3 h-3" /> Allergy: {p.allergies[0]}
                        </span>
                      )}
                    </td>

                    {/* Last Visit */}
                    <td className="py-3.5 px-4 text-slate-500 font-medium">
                      {p.lastVisit}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button 
                          type="button"
                          onClick={() => setSelectedPatient(p)}
                          className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="View Electronic Health Record"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button 
                          type="button"
                          onClick={() => {
                            setSelectedPatientForAi(p);
                            setActiveTab('ai');
                          }}
                          className="p-1.5 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950 rounded-lg transition-colors"
                          title="AI Clinical Summary"
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>

                        <button 
                          type="button"
                          onClick={() => setEditingPatient(p)}
                          className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Edit Patient Info"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button 
                          type="button"
                          onClick={() => {
                            if (confirm(`Delete patient record for ${p.name}?`)) {
                              deletePatient(p.id);
                            }
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Page <span className="font-bold">{currentPage}</span> of {totalPages} ({filteredPatients.length} total)
            </span>
            <div className="flex items-center gap-2">
              <button 
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(c => c - 1)}
                className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(c => c + 1)}
                className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 rounded-lg transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Patient Detail EHR Drawer Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-in fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 h-full overflow-y-auto p-6 md:p-8 shadow-2xl space-y-6">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white font-extrabold flex items-center justify-center text-lg">
                  {selectedPatient.name.split(' ').map(n=>n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedPatient.name}</h3>
                  <p className="text-xs text-slate-500">{selectedPatient.id} • {selectedPatient.age} yrs • {selectedPatient.gender} • Blood Group: <span className="font-bold text-rose-600">{selectedPatient.bloodGroup}</span></p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setSelectedPatient(null)}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Quick Action Drawer Buttons */}
            <div className="flex items-center gap-3">
              <button 
                type="button"
                onClick={() => {
                  setSelectedPatientForAi(selectedPatient);
                  setSelectedPatient(null);
                  setActiveTab('ai');
                }}
                className="flex-1 py-2.5 px-4 bg-brand-50 dark:bg-brand-950/60 hover:bg-brand-100 text-brand-600 dark:text-brand-400 font-bold text-xs rounded-xl border border-brand-200 dark:border-brand-800 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-brand-500" />
                Analyze EHR with AI
              </button>

              <button 
                type="button"
                onClick={() => {
                  onOpenAddPrescription();
                  setSelectedPatient(null);
                }}
                className="flex-1 py-2.5 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-2"
              >
                <Stethoscope className="w-4 h-4" />
                Create Prescription
              </button>
            </div>

            {/* Vitals Summary Card Grid */}
            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/60">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-rose-500" />
                Latest Vitals ({selectedPatient.lastVisit})
              </h4>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Blood Pressure</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">{selectedPatient.vitals?.bp || '120/80'}</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Pulse Rate</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">{selectedPatient.vitals?.pulse || '72 bpm'}</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Body Temp</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white mt-0.5">{selectedPatient.vitals?.temp || '98.6 °F'}</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">SpO2 Oxygen</p>
                  <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">{selectedPatient.vitals?.oxygen || '98%'}</p>
                </div>
              </div>
            </div>

            {/* Medical History & Allergies */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-brand-500" />
                  Medical Diagnoses & History
                </h4>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(selectedPatient.medicalHistory) 
                    ? selectedPatient.medicalHistory.map((item, i) => (
                        <span key={i} className="px-3 py-1 bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-semibold text-xs rounded-xl border border-brand-200 dark:border-brand-800">
                          {item}
                        </span>
                      ))
                    : <span className="text-xs text-slate-600">{selectedPatient.medicalHistory}</span>
                  }
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Known Allergies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(selectedPatient.allergies) 
                    ? selectedPatient.allergies.map((item, i) => (
                        <span key={i} className="px-3 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 font-semibold text-xs rounded-xl border border-amber-200 dark:border-amber-800">
                          {item}
                        </span>
                      ))
                    : <span className="text-xs text-slate-600">{selectedPatient.allergies}</span>
                  }
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-indigo-500" />
                  Current Active Medications
                </h4>
                <ul className="space-y-1.5">
                  {Array.isArray(selectedPatient.currentMedications) 
                    ? selectedPatient.currentMedications.map((med, i) => (
                        <li key={i} className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/60 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                          {med}
                        </li>
                      ))
                    : <li className="text-xs text-slate-600">{selectedPatient.currentMedications}</li>
                  }
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Emergency Contact Information:</p>
                <p className="text-xs text-slate-500 mt-1">{selectedPatient.emergencyContact}</p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Add Patient Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add New Patient Electronic Record</h3>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                  <input 
                    type="text" required
                    value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Arthur Pendelton"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Age *</label>
                  <input 
                    type="number" required
                    value={formData.age} onChange={e=>setFormData({...formData, age: e.target.value})}
                    placeholder="e.g. 45"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Gender *</label>
                  <select 
                    value={formData.gender} onChange={e=>setFormData({...formData, gender: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Blood Group *</label>
                  <select 
                    value={formData.bloodGroup} onChange={e=>setFormData({...formData, bloodGroup: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  >
                    <option value="O+">O+</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                    <option value="O-">O-</option>
                    <option value="A-">A-</option>
                    <option value="B-">B-</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone *</label>
                  <input 
                    type="text" required
                    value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 123-4567"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input 
                  type="email"
                  value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})}
                  placeholder="patient@example.com"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Medical Diagnoses / History (Comma Separated)</label>
                <input 
                  type="text"
                  value={formData.medicalHistory} onChange={e=>setFormData({...formData, medicalHistory: e.target.value})}
                  placeholder="e.g. Essential Hypertension, Asthma"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Known Allergies</label>
                  <input 
                    type="text"
                    value={formData.allergies} onChange={e=>setFormData({...formData, allergies: e.target.value})}
                    placeholder="e.g. Penicillin, Latex"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Current Medications</label>
                  <input 
                    type="text"
                    value={formData.currentMedications} onChange={e=>setFormData({...formData, currentMedications: e.target.value})}
                    placeholder="e.g. Lisinopril 10mg daily"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Emergency Contact Info</label>
                <input 
                  type="text"
                  value={formData.emergencyContact} onChange={e=>setFormData({...formData, emergencyContact: e.target.value})}
                  placeholder="e.g. Jane Doe (Spouse) - +1 (555) 999-0000"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button 
                  type="button" onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-brand-600 text-white font-bold rounded-xl shadow-md"
                >
                  Save Patient Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Patient Modal */}
      {editingPatient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Edit Patient Record ({editingPatient.id})</h3>
              <button type="button" onClick={() => setEditingPatient(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input 
                  type="text" required
                  value={editingPatient.name} onChange={e=>setEditingPatient({...editingPatient, name: e.target.value})}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                  <input 
                    type="text" required
                    value={editingPatient.phone} onChange={e=>setEditingPatient({...editingPatient, phone: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input 
                    type="email"
                    value={editingPatient.email} onChange={e=>setEditingPatient({...editingPatient, email: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button 
                  type="button" onClick={() => setEditingPatient(null)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-brand-600 text-white font-bold rounded-xl shadow-md"
                >
                  Update Patient Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
