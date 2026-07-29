import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileText, Plus, Trash2, Printer, Eye, 
  Stethoscope, X
} from 'lucide-react';

export const PrescriptionsView = ({ isCreateModalOpen, setIsCreateModalOpen }) => {
  const { prescriptions, patients, doctorProfile, addPrescription, rxPrefill } = useApp();

  const [activePreviewRx, setActivePreviewRx] = useState(null);

  // Builder Form State
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [symptoms, setSymptoms] = useState('Mild morning headache, elevated blood pressure (130/84 mmHg).');
  const [diagnosis, setDiagnosis] = useState('Essential Hypertension Stage 1');
  const [instructions, setInstructions] = useState('Maintain low sodium diet (<2000mg/day). Monitor blood pressure daily morning and evening.');
  const [followUpDate, setFollowUpDate] = useState('2026-08-25');
  const [medicines, setMedicines] = useState([
    { name: 'Lisinopril', dosage: '10mg', frequency: '1-0-0 (Morning)', duration: '30 Days', notes: 'Take after breakfast' },
    { name: 'Amlovas', dosage: '5mg', frequency: '0-0-1 (Night)', duration: '30 Days', notes: 'Monitor ankle edema' }
  ]);

  // Sync AI prefill if available
  useEffect(() => {
    if (rxPrefill) {
      if (rxPrefill.patientId) setSelectedPatientId(rxPrefill.patientId);
      if (rxPrefill.symptoms) setSymptoms(rxPrefill.symptoms);
      if (rxPrefill.diagnosis) setDiagnosis(rxPrefill.diagnosis);
      if (rxPrefill.instructions) setInstructions(rxPrefill.instructions);
    }
  }, [rxPrefill]);

  const handleAddMedicineRow = () => {
    setMedicines([...medicines, { name: '', dosage: '', frequency: '1-0-1 (BID)', duration: '7 Days', notes: '' }]);
  };

  const handleRemoveMedicineRow = (index) => {
    setMedicines(medicines.filter((_, idx) => idx !== index));
  };

  const handleMedicineChange = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const patientObj = patients.find(p => p.id === selectedPatientId) || patients[0];
    const newRx = addPrescription({
      patientId: patientObj.id,
      patientName: patientObj.name,
      patientAge: patientObj.age,
      patientGender: patientObj.gender,
      patientBloodGroup: patientObj.bloodGroup,
      symptoms,
      diagnosis,
      medicines,
      instructions,
      followUpDate
    });
    setIsCreateModalOpen(false);
    setActivePreviewRx(newRx);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            Digitized Prescription Generator ({prescriptions.length})
          </h2>
          <p className="text-xs text-slate-500">Create professional medical prescriptions with official clinic header and doctor signature</p>
        </div>

        <button 
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create New Prescription
        </button>
      </div>

      {/* Prescriptions List Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Issued Clinic Prescriptions</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-6">Rx Number</th>
                <th className="py-3.5 px-4">Patient Name</th>
                <th className="py-3.5 px-4">Diagnosis</th>
                <th className="py-3.5 px-4">Medicines Count</th>
                <th className="py-3.5 px-4">Follow-up Date</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
              {prescriptions.map((rx) => (
                <tr key={rx.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-6 font-bold text-brand-600 dark:text-brand-400">
                    {rx.id}
                    <p className="text-[10px] text-slate-400 font-normal">{rx.date}</p>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    {rx.patientName}
                    <p className="text-[10px] text-slate-400 font-normal">{rx.patientId}</p>
                  </td>

                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300 font-medium">
                    {rx.diagnosis}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                      {rx.medicines?.length || 0} Drugs Prescribed
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-500 font-medium">
                    {rx.followUpDate || 'N/A'}
                  </td>

                  <td className="py-3.5 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        type="button"
                        onClick={() => setActivePreviewRx(rx)}
                        className="px-3 py-1.5 bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 font-bold text-xs rounded-xl border border-brand-200 dark:border-brand-800 flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Preview & Print PDF
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE PRESCRIPTION MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-brand-600" />
                Create Digitized Prescription
              </h3>
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              
              {/* Patient Selector */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Select Patient *</label>
                <select 
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium text-slate-900 dark:text-white"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id}) - Age {p.age}, {p.gender}, Blood: {p.bloodGroup}</option>
                  ))}
                </select>
              </div>

              {/* Symptoms & Diagnosis */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Chief Symptoms *</label>
                  <textarea 
                    rows="2" required
                    value={symptoms}
                    onChange={e=>setSymptoms(e.target.value)}
                    placeholder="e.g. Cough, fever, sore throat..."
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none resize-none text-slate-900 dark:text-white"
                  ></textarea>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Clinical Diagnosis Notes *</label>
                  <textarea 
                    rows="2" required
                    value={diagnosis}
                    onChange={e=>setDiagnosis(e.target.value)}
                    placeholder="e.g. Acute Bronchitis"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none resize-none text-slate-900 dark:text-white"
                  ></textarea>
                </div>
              </div>

              {/* Dynamic Drug Table */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                    Prescribed Medications
                  </h4>
                  <button 
                    type="button" 
                    onClick={handleAddMedicineRow}
                    className="px-3 py-1 bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400 font-bold rounded-lg border border-brand-200 dark:border-brand-800 flex items-center gap-1 text-[11px]"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Drug Row
                  </button>
                </div>

                {medicines.map((med, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200/70 dark:border-slate-700/60">
                    <div className="col-span-4">
                      <input 
                        type="text" placeholder="Medicine Name (e.g. Amoxicillin)" required
                        value={med.name} onChange={e=>handleMedicineChange(idx, 'name', e.target.value)}
                        className="w-full p-2 bg-white dark:bg-slate-900 border rounded-lg outline-none font-bold text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="col-span-2">
                      <input 
                        type="text" placeholder="Dosage (e.g. 500mg)" required
                        value={med.dosage} onChange={e=>handleMedicineChange(idx, 'dosage', e.target.value)}
                        className="w-full p-2 bg-white dark:bg-slate-900 border rounded-lg outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="col-span-2">
                      <select 
                        value={med.frequency} onChange={e=>handleMedicineChange(idx, 'frequency', e.target.value)}
                        className="w-full p-2 bg-white dark:bg-slate-900 border rounded-lg outline-none text-slate-900 dark:text-white"
                      >
                        <option value="1-0-1 (BID)">1-0-1 (BID)</option>
                        <option value="1-0-0 (Morning)">1-0-0 (Morning)</option>
                        <option value="0-0-1 (Night)">0-0-1 (Night)</option>
                        <option value="1-1-1 (TID)">1-1-1 (TID)</option>
                        <option value="PRN (As Needed)">PRN (As Needed)</option>
                      </select>
                    </div>
                    <div className="col-span-3">
                      <input 
                        type="text" placeholder="Duration / Notes (e.g. 7 Days after food)"
                        value={med.duration} onChange={e=>handleMedicineChange(idx, 'duration', e.target.value)}
                        className="w-full p-2 bg-white dark:bg-slate-900 border rounded-lg outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="col-span-1 text-center">
                      <button 
                        type="button" 
                        onClick={() => handleRemoveMedicineRow(idx)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Instructions & Follow-up */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Patient Lifestyle & Dietary Instructions</label>
                  <input 
                    type="text"
                    value={instructions} onChange={e=>setInstructions(e.target.value)}
                    placeholder="e.g. Drink plenty of warm fluids. Avoid cold beverages."
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Follow-up Date</label>
                  <input 
                    type="date"
                    value={followUpDate} onChange={e=>setFollowUpDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button 
                  type="button" onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-brand-600 text-white font-bold rounded-xl shadow-md flex items-center gap-2"
                >
                  Generate Prescription PDF
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* PROFESSIONAL RX PDF PRINT / PREVIEW MODAL */}
      {activePreviewRx && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-3xl w-full p-8 shadow-2xl space-y-6 max-h-[95vh] overflow-y-auto relative border border-slate-200">
            
            {/* Modal Control Toolbar (Hidden in print) */}
            <div className="no-print flex items-center justify-between pb-4 border-b border-slate-200">
              <span className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                Print Preview • Official Medical Letterhead
              </span>
              <div className="flex items-center gap-2">
                <button 
                  type="button"
                  onClick={handlePrint}
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
                <button 
                  type="button"
                  onClick={() => setActivePreviewRx(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* PRINTABLE RX CONTAINER TARGET */}
            <div id="printable-prescription" className="space-y-6 bg-white p-4">
              
              {/* Clinic Letterhead Header */}
              <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center font-black text-xl">
                    🩺
                  </div>
                  <div>
                    <h2 className="text-xl font-black tracking-tight text-slate-900 uppercase">{activePreviewRx.clinicName || doctorProfile.clinicName}</h2>
                    <p className="text-xs text-slate-600">{activePreviewRx.clinicAddress || doctorProfile.clinicAddress}</p>
                    <p className="text-xs text-slate-600">Phone: {activePreviewRx.clinicPhone || doctorProfile.phone} • Emergency 24/7</p>
                  </div>
                </div>

                <div className="text-right">
                  <h3 className="text-sm font-extrabold text-slate-900">{activePreviewRx.doctorName || doctorProfile.name}</h3>
                  <p className="text-xs text-slate-600 font-semibold">{doctorProfile.specialty}</p>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">License #: {activePreviewRx.licenseNo || doctorProfile.licenseNo}</p>
                </div>
              </div>

              {/* Patient Info Bar */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Patient Name</p>
                  <p className="font-extrabold text-slate-900 text-sm">{activePreviewRx.patientName}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Patient ID & Blood</p>
                  <p className="font-bold text-slate-800">{activePreviewRx.patientId} ({activePreviewRx.patientBloodGroup || 'O+'})</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Rx Date</p>
                  <p className="font-bold text-slate-800">{activePreviewRx.date}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Rx Serial #</p>
                  <p className="font-bold text-brand-600">{activePreviewRx.id}</p>
                </div>
              </div>

              {/* Clinical Symptoms & Diagnosis */}
              <div className="space-y-2 text-xs">
                <p><span className="font-extrabold text-slate-900 uppercase">Chief Symptoms:</span> {activePreviewRx.symptoms}</p>
                <p><span className="font-extrabold text-slate-900 uppercase">Clinical Diagnosis:</span> <span className="font-bold text-brand-700">{activePreviewRx.diagnosis}</span></p>
              </div>

              {/* Rx Symbol Header */}
              <div className="pt-2">
                <div className="text-3xl font-black text-slate-900 tracking-tighter mb-2">Rx</div>

                {/* Drug Table */}
                <table className="w-full text-left text-xs border-collapse border border-slate-200">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px]">
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-3">Medication Name</th>
                      <th className="py-2.5 px-3">Dosage</th>
                      <th className="py-2.5 px-3">Frequency</th>
                      <th className="py-2.5 px-3">Duration & Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activePreviewRx.medicines?.map((m, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-bold text-slate-400">{idx + 1}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-900">{m.name}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-700">{m.dosage}</td>
                        <td className="py-2.5 px-3 font-semibold text-brand-700">{m.frequency}</td>
                        <td className="py-2.5 px-3 text-slate-600">{m.duration} {m.notes ? `(${m.notes})` : ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Special Patient Instructions & Follow-up */}
              <div className="pt-4 space-y-2 text-xs border-t border-slate-200">
                <p><span className="font-extrabold text-slate-900 uppercase">Patient Advice & Diet:</span> {activePreviewRx.instructions}</p>
                <p><span className="font-extrabold text-slate-900 uppercase">Next Follow-up Date:</span> <span className="font-bold text-emerald-700">{activePreviewRx.followUpDate}</span></p>
              </div>

              {/* Doctor Signature Block & Seal */}
              <div className="pt-8 flex items-end justify-between">
                <div>
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-brand-500/40 flex items-center justify-center text-[9px] font-black text-brand-600 uppercase text-center p-1 leading-tight rotate-[-12deg]">
                    MediFlow Verified Practice Seal
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-serif italic text-lg text-slate-800 font-bold mb-1 border-b border-slate-400 pb-1 inline-block px-4">
                    {doctorProfile.name}
                  </div>
                  <p className="text-[11px] font-bold text-slate-900">{doctorProfile.name}</p>
                  <p className="text-[10px] text-slate-500">Authorized Physician Signature</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
