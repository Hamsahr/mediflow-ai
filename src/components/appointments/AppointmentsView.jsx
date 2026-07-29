import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Calendar as CalendarIcon, Clock, Plus, Filter, CheckCircle2, 
  XCircle, Sparkles, User, MapPin, X
} from 'lucide-react';

export const AppointmentsView = ({ isScheduleModalOpen, setIsScheduleModalOpen }) => {
  const { appointments, patients, doctorProfile, addAppointment, updateAppointmentStatus, deleteAppointment, setSelectedPatientForAi, setActiveTab } = useApp();
  
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' | 'list'
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedDate, setSelectedDate] = useState('2026-07-25');

  // Schedule Modal Form
  const [formData, setFormData] = useState({
    patientId: patients[0]?.id || '',
    patientName: patients[0]?.name || '',
    date: '2026-07-25',
    time: '10:00 AM',
    reason: 'Routine Medical Consultation & Checkup',
    type: 'Follow-up',
    room: 'Examination Room 1'
  });

  const filteredAppointments = appointments.filter(a => {
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchesStatus;
  });

  const handlePatientSelect = (pId) => {
    const p = patients.find(pt => pt.id === pId);
    if (p) {
      setFormData({ ...formData, patientId: p.id, patientName: p.name });
    }
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    addAppointment(formData);
    setIsScheduleModalOpen(false);
  };

  // Group by date for calendar view
  const datesList = ['2026-07-24', '2026-07-25', '2026-07-26', '2026-07-27', '2026-07-28'];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            Clinic Consultation Schedule ({appointments.length})
          </h2>
          <p className="text-xs text-slate-500">Manage patient bookings, consultation rooms, and daily calendar</p>
        </div>

        <div className="flex items-center gap-3">
          
          {/* View Toggle */}
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-200 dark:border-slate-700">
            <button 
              type="button"
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                viewMode === 'calendar' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              Calendar Grid
            </button>
            <button 
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                viewMode === 'list' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'
              }`}
            >
              List View
            </button>
          </div>

          <button 
            type="button"
            onClick={() => setIsScheduleModalOpen(true)}
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" />
            Schedule Appointment
          </button>
        </div>
      </div>

      {/* Date Navigation & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
        
        {/* Date Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          {datesList.map((d) => {
            const isToday = d === '2026-07-25';
            const count = appointments.filter(a => a.date === d).length;
            const formatted = new Date(d + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

            return (
              <button 
                key={d}
                type="button"
                onClick={() => setSelectedDate(d)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                  selectedDate === d 
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20' 
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                <span>{formatted}</span>
                {isToday && <span className="px-1.5 py-0.5 text-[9px] bg-emerald-400 text-slate-950 font-black rounded-md">TODAY</span>}
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedDate === d ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status Filter Dropdown */}
        <div className="flex items-center gap-2 min-w-[180px]">
          <Filter className="w-4 h-4 text-slate-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full py-1.5 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none text-slate-900 dark:text-white font-medium"
          >
            <option value="All">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

      </div>

      {/* CALENDAR VIEW */}
      {viewMode === 'calendar' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAppointments.filter(a => a.date === selectedDate).length === 0 ? (
            <div className="col-span-full bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800">
              <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No appointments scheduled for this date.</p>
              <p className="text-xs text-slate-400 mt-1">Click "Schedule Appointment" above to add a patient slot.</p>
            </div>
          ) : (
            filteredAppointments.filter(a => a.date === selectedDate).map((apt) => (
              <div 
                key={apt.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 text-xs font-black rounded-full flex items-center gap-1 border border-brand-200 dark:border-brand-800">
                      <Clock className="w-3.5 h-3.5" />
                      {apt.time}
                    </span>
                    <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full ${
                      apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' :
                      apt.status === 'In-Progress' ? 'bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-400 animate-pulse' :
                      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      {apt.status}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{apt.patientName}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{apt.reason}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5 font-medium">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {apt.doctorName}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-500" />
                      {apt.room}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2">
                  <button 
                    type="button"
                    onClick={() => {
                      const p = patients.find(pt => pt.name === apt.patientName);
                      if (p) setSelectedPatientForAi(p);
                      setActiveTab('ai');
                    }}
                    className="flex-1 py-1.5 px-2 bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 text-xs font-bold rounded-xl border border-brand-200 dark:border-brand-800 flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Clinical Notes
                  </button>

                  {apt.status !== 'Completed' ? (
                    <button 
                      type="button"
                      onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                      className="py-1.5 px-3 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-sm"
                    >
                      Done
                    </button>
                  ) : (
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Complete
                    </span>
                  )}
                </div>

              </div>
            ))
          )}
        </div>
      ) : (
        /* LIST VIEW TABLE */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6">Time & Date</th>
                  <th className="py-3.5 px-4">Patient</th>
                  <th className="py-3.5 px-4">Reason for Consultation</th>
                  <th className="py-3.5 px-4">Room & Type</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-6 font-bold text-brand-600 dark:text-brand-400">
                      {apt.time}
                      <p className="text-[10px] text-slate-400 font-medium">{apt.date}</p>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      {apt.patientName}
                      <p className="text-[10px] text-slate-400 font-normal">{apt.patientId}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                      {apt.reason}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{apt.room}</p>
                      <p className="text-[10px] text-slate-400">{apt.type}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${
                        apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' :
                        apt.status === 'In-Progress' ? 'bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-400' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {apt.status !== 'Completed' && (
                          <button 
                            type="button"
                            onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                            className="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white font-bold text-[11px] rounded-lg"
                          >
                            Complete
                          </button>
                        )}
                        <button 
                          type="button"
                          onClick={() => deleteAppointment(apt.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Schedule Appointment Modal */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Schedule New Consultation</h3>
              <button type="button" onClick={() => setIsScheduleModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Select Patient *</label>
                <select 
                  value={formData.patientId} 
                  onChange={(e) => handlePatientSelect(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id}) - {p.bloodGroup}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Date *</label>
                  <input 
                    type="date" required
                    value={formData.date}
                    onChange={e=>setFormData({...formData, date: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Time Slot *</label>
                  <select 
                    value={formData.time}
                    onChange={e=>setFormData({...formData, time: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:15 AM">11:15 AM</option>
                    <option value="01:30 PM">01:30 PM</option>
                    <option value="02:45 PM">02:45 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Reason for Visit *</label>
                <input 
                  type="text" required
                  value={formData.reason}
                  onChange={e=>setFormData({...formData, reason: e.target.value})}
                  placeholder="e.g. Hypertension medication review"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Consultation Room</label>
                  <select 
                    value={formData.room}
                    onChange={e=>setFormData({...formData, room: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl outline-none font-medium"
                  >
                    <option value="Examination Room 1">Examination Room 1</option>
                    <option value="Examination Room 2">Examination Room 2</option>
                    <option value="Consultation Room A">Consultation Room A</option>
                    <option value="Consultation Room B">Consultation Room B</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Attending Physician</label>
                  <input 
                    type="text" disabled value={doctorProfile.name}
                    className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border rounded-xl outline-none text-slate-500 font-semibold"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button 
                  type="button" onClick={() => setIsScheduleModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-brand-600 text-white font-bold rounded-xl shadow-md"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
