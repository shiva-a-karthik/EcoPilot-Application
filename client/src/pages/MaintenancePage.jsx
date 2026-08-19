import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function MaintenancePage() {
  const [records, setRecords] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Maintenance type options with typical EV service cost estimates (₹)
  const MAINTENANCE_TYPES = [
    { label: 'Annual General Service',          cost: 2500 },
    { label: 'Battery Health Check',            cost: 800 },
    { label: 'Battery Coolant Flush',           cost: 3500 },
    { label: 'Brake Pad Replacement',           cost: 2800 },
    { label: 'Brake Fluid Change',              cost: 600 },
    { label: 'Tyre Rotation',                   cost: 500 },
    { label: 'Tyre Replacement (set of 4)',     cost: 12000 },
    { label: 'Wheel Alignment & Balancing',     cost: 800 },
    { label: 'Cabin Air Filter Replacement',    cost: 700 },
    { label: 'Wiper Blade Replacement',         cost: 400 },
    { label: 'Software / Firmware Update',      cost: 0 },
    { label: 'Suspension Inspection',           cost: 1200 },
    { label: 'Charging Port Inspection',        cost: 500 },
    { label: 'AC System Service',               cost: 2000 },
    { label: 'Coolant Level Top-Up',            cost: 300 },
    { label: 'Motor Inspection',                cost: 1500 },
    { label: 'Lights & Electricals Check',      cost: 600 },
    { label: 'Full Vehicle Inspection',         cost: 1800 },
    { label: 'Other',                           cost: 0 },
  ];

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    vehicleId: '',
    maintenanceType: '',
    date: '',
    status: 'Scheduled',
    priority: 'Medium',
    estimatedCost: '',
    notes: ''
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [maintenanceRes, vehiclesRes] = await Promise.all([
        api.maintenance.getAll(),
        api.vehicles.getAll()
      ]);
      setRecords(maintenanceRes.records || []);
      setVehicles(vehiclesRes.vehicles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openModal = (record = null) => {
    if (record) {
      setEditingId(record._id);
      setFormData({
        vehicleId: record.vehicleId?._id || '',
        maintenanceType: record.maintenanceType,
        date: new Date(record.date).toISOString().split('T')[0],
        status: record.status,
        priority: record.priority,
        estimatedCost: record.estimatedCost || '',
        notes: record.notes || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        vehicleId: vehicles.length > 0 ? vehicles[0]._id : '',
        maintenanceType: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Scheduled',
        priority: 'Medium',
        estimatedCost: '',
        notes: ''
      });
    }
    setError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // When maintenance type changes, auto-fill the estimated cost
    if (name === 'maintenanceType') {
      const match = MAINTENANCE_TYPES.find(t => t.label === value);
      setFormData(prev => ({
        ...prev,
        maintenanceType: value,
        estimatedCost: match ? match.cost : prev.estimatedCost
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.vehicleId) {
      setError("Please select a vehicle. If you haven't added one, go to My Vehicles first.");
      return;
    }
    try {
      const payload = {
        ...formData,
        estimatedCost: Number(formData.estimatedCost) || 0
      };

      if (editingId) {
        await api.maintenance.update(editingId, payload);
      } else {
        await api.maintenance.add(payload);
      }
      
      await fetchData();
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.maintenance.delete(id);
        await fetchData();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-slateDark sm:text-3xl">
            Maintenance
          </h1>
          <p className="mt-1 text-brand-slateMuted">
            Track service history and upcoming maintenance.
          </p>
        </div>
        <button onClick={() => openModal()} className="btn-primary shrink-0">
          Add Record
        </button>
      </div>

      {error && !isModalOpen && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-tealLight border-t-brand-emerald"></div>
        </div>
      ) : records.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-brand-slateMuted">No maintenance records found.</p>
          <button onClick={() => openModal()} className="mt-4 text-brand-emerald hover:text-brand-tealDark font-medium">
            + Add your first record
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-brand-slateDark">Date</th>
                  <th className="px-6 py-3 text-left font-semibold text-brand-slateDark">Vehicle</th>
                  <th className="px-6 py-3 text-left font-semibold text-brand-slateDark">Type</th>
                  <th className="px-6 py-3 text-left font-semibold text-brand-slateDark">Cost</th>
                  <th className="px-6 py-3 text-left font-semibold text-brand-slateDark">Status</th>
                  <th className="px-6 py-3 text-right font-semibold text-brand-slateDark">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {records.map((r) => (
                  <tr key={r._id} className="hover:bg-slate-50/50">
                    <td className="whitespace-nowrap px-6 py-4 text-brand-slateMuted font-medium">
                      {new Date(r.date).toLocaleDateString()}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-brand-slateDark font-medium">
                      {r.vehicleId?.modelName || r.vehicleId?.registrationNumber || 'Unknown Vehicle'}
                    </td>
                    <td className="px-6 py-4 text-brand-slateDark">
                      {r.maintenanceType}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-brand-slateDark">
                      ₹{r.estimatedCost?.toLocaleString() || 0}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold
                        ${r.status === 'Completed' ? 'bg-green-100 text-green-800' : ''}
                        ${r.status === 'Overdue' ? 'bg-red-100 text-red-800' : ''}
                        ${r.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : ''}
                        ${r.status === 'Due' ? 'bg-orange-100 text-orange-800' : ''}
                      `}>
                        {r.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <button onClick={() => openModal(r)} className="text-brand-slateMuted hover:text-brand-emerald mr-3" title="Edit">
                         <svg className="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                      </button>
                      <button onClick={() => handleDelete(r._id)} className="text-brand-slateMuted hover:text-red-600" title="Delete">
                         <svg className="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
               <h3 className="text-lg font-bold text-brand-slateDark">{editingId ? 'Edit Record' : 'Add Record'}</h3>
               <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
               </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              {error && (
                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-slateDark mb-1">Vehicle</label>
                  <select required name="vehicleId" value={formData.vehicleId} onChange={handleChange} className="form-input">
                    <option value="" disabled>Select a vehicle</option>
                    {vehicles.map(v => (
                       <option key={v._id} value={v._id}>{v.manufacturer} {v.modelName} ({v.registrationNumber})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-slateDark mb-1">Maintenance Type</label>
                  <select required name="maintenanceType" value={formData.maintenanceType} onChange={handleChange} className="form-input">
                    <option value="" disabled>Select a service type</option>
                    {MAINTENANCE_TYPES.map(t => (
                      <option key={t.label} value={t.label}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Date</label>
                     <input required type="date" name="date" value={formData.date} onChange={handleChange} className="form-input" />
                   </div>
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">
                       Estimated Cost (₹)
                       <span className="ml-1 text-xs font-normal text-brand-slateMuted">— auto-filled, editable</span>
                     </label>
                     <input type="number" min="0" name="estimatedCost" value={formData.estimatedCost} onChange={handleChange} className="form-input" placeholder="0" />
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Status</label>
                     <select name="status" value={formData.status} onChange={handleChange} className="form-input">
                       <option value="Scheduled">Scheduled</option>
                       <option value="Due">Due</option>
                       <option value="Completed">Completed</option>
                       <option value="Overdue">Overdue</option>
                     </select>
                   </div>
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Priority</label>
                     <select name="priority" value={formData.priority} onChange={handleChange} className="form-input">
                       <option value="Low">Low</option>
                       <option value="Medium">Medium</option>
                       <option value="High">High</option>
                     </select>
                   </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-slateDark mb-1">Notes</label>
                  <textarea name="notes" value={formData.notes} onChange={handleChange} className="form-input resize-none h-20" placeholder="Optional notes..."></textarea>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                   <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-medium text-brand-slateMuted hover:text-brand-slateDark">Cancel</button>
                   <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Add Record'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
