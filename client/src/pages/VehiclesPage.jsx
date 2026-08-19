import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    manufacturer: '',
    modelName: '',
    registrationNumber: '',
    vehicleType: 'Car',
    batteryCapacity: '',
    currentBatteryLevel: '',
    estimatedRange: ''
  });

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const res = await api.vehicles.getAll();
      setVehicles(res.vehicles);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const openModal = (vehicle = null) => {
    if (vehicle) {
      setEditingId(vehicle._id);
      setFormData({
        manufacturer: vehicle.manufacturer,
        modelName: vehicle.modelName,
        registrationNumber: vehicle.registrationNumber,
        vehicleType: vehicle.vehicleType,
        batteryCapacity: vehicle.batteryCapacity,
        currentBatteryLevel: vehicle.currentBatteryLevel,
        estimatedRange: vehicle.estimatedRange
      });
    } else {
      setEditingId(null);
      setFormData({
        manufacturer: '',
        modelName: '',
        registrationNumber: '',
        vehicleType: 'Car',
        batteryCapacity: '',
        currentBatteryLevel: '',
        estimatedRange: ''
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
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        batteryCapacity: Number(formData.batteryCapacity),
        currentBatteryLevel: Number(formData.currentBatteryLevel),
        estimatedRange: Number(formData.estimatedRange)
      };

      if (editingId) {
        await api.vehicles.update(editingId, payload);
      } else {
        await api.vehicles.add(payload);
      }
      
      await fetchVehicles();
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await api.vehicles.delete(id);
        await fetchVehicles();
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
            My Vehicles
          </h1>
          <p className="mt-1 text-brand-slateMuted">
            Manage your electric vehicles.
          </p>
        </div>
        <button
          onClick={() => openModal()}
          className="btn-primary"
        >
          Add Vehicle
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
      ) : vehicles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-brand-slateMuted">You haven't added any vehicles yet.</p>
          <button onClick={() => openModal()} className="mt-4 text-brand-emerald hover:text-brand-tealDark font-medium">
            + Add your first vehicle
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {vehicles.map((v) => (
            <div key={v._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <h2 className="text-lg font-bold text-brand-slateDark">{v.manufacturer} {v.modelName}</h2>
                    <p className="text-xs text-brand-slateMuted font-mono mt-1">{v.registrationNumber}</p>
                 </div>
                 <div className="flex gap-2">
                    <button onClick={() => openModal(v)} className="text-brand-slateMuted hover:text-brand-emerald" title="Edit">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                    </button>
                    <button onClick={() => handleDelete(v._id)} className="text-brand-slateMuted hover:text-red-600" title="Delete">
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                 <div className="bg-slate-50 p-3 rounded-xl">
                    <p className="text-xs text-brand-slateMuted font-medium uppercase">Battery</p>
                    <p className="text-lg font-semibold text-brand-slateDark">{v.currentBatteryLevel}%</p>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-xl">
                    <p className="text-xs text-brand-slateMuted font-medium uppercase">Range</p>
                    <p className="text-lg font-semibold text-brand-slateDark">{Math.round(v.estimatedRange * (v.currentBatteryLevel/100))} km</p>
                 </div>
                 <div className="bg-slate-50 p-3 rounded-xl col-span-2 flex justify-between items-center">
                    <div>
                       <p className="text-xs text-brand-slateMuted font-medium uppercase">Capacity</p>
                       <p className="text-sm font-semibold text-brand-slateDark">{v.batteryCapacity} kWh</p>
                    </div>
                    <div className="text-right">
                       <p className="text-xs text-brand-slateMuted font-medium uppercase">Type</p>
                       <p className="text-sm font-semibold text-brand-slateDark">{v.vehicleType}</p>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
               <h3 className="text-lg font-bold text-brand-slateDark">{editingId ? 'Edit Vehicle' : 'Add Vehicle'}</h3>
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
                <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Manufacturer</label>
                     <input required type="text" name="manufacturer" value={formData.manufacturer} onChange={handleChange} className="form-input" placeholder="e.g. Tata" />
                   </div>
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Model Name</label>
                     <input required type="text" name="modelName" value={formData.modelName} onChange={handleChange} className="form-input" placeholder="e.g. Nexon EV" />
                   </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-slateDark mb-1">Registration Number</label>
                  <input required type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} className="form-input uppercase" placeholder="e.g. KA-01-EV-1234" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-slateDark mb-1">Vehicle Type</label>
                  <select name="vehicleType" value={formData.vehicleType} onChange={handleChange} className="form-input">
                    <option value="Car">Car</option>
                    <option value="Bike">Bike</option>
                    <option value="Scooter">Scooter</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Battery Capacity (kWh)</label>
                     <input required type="number" min="1" step="0.1" name="batteryCapacity" value={formData.batteryCapacity} onChange={handleChange} className="form-input" placeholder="e.g. 40.5" />
                   </div>
                   <div className="col-span-1">
                     <label className="block text-sm font-medium text-brand-slateDark mb-1">Current Battery (%)</label>
                     <input required type="number" min="0" max="100" name="currentBatteryLevel" value={formData.currentBatteryLevel} onChange={handleChange} className="form-input" placeholder="0-100" />
                   </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-slateDark mb-1">Max Estimated Range (km)</label>
                  <input required type="number" min="1" name="estimatedRange" value={formData.estimatedRange} onChange={handleChange} className="form-input" placeholder="Range at 100% charge" />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                   <button type="button" onClick={closeModal} className="px-4 py-2 text-sm font-medium text-brand-slateMuted hover:text-brand-slateDark">Cancel</button>
                   <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Add Vehicle'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
