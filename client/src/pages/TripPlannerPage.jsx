import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function TripPlannerPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  const [distance, setDistance] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await api.vehicles.getAll();
        setVehicles(res.vehicles || []);
        if (res.vehicles && res.vehicles.length > 0) {
          setSelectedVehicleId(res.vehicles[0]._id);
        }
      } catch (err) {
        console.error('Failed to fetch vehicles:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const handleCalculate = (e) => {
    e.preventDefault();
    if (!selectedVehicleId || !distance) return;

    const vehicle = vehicles.find(v => v._id === selectedVehicleId);
    if (!vehicle) return;

    const distNum = Number(distance);
    
    // Calculate realistic range based on current battery %
    const maxRange = vehicle.estimatedRange;
    const currentBattery = vehicle.currentBatteryLevel; // percentage
    const currentRange = maxRange * (currentBattery / 100);

    const requiredBatteryPercent = (distNum / maxRange) * 100;
    const remainingBatteryPercent = currentBattery - requiredBatteryPercent;
    
    const isFeasible = distNum <= currentRange;
    const needsCharging = !isFeasible || remainingBatteryPercent < 15; // Warn if reaching below 15%

    setResult({
      vehicleName: `${vehicle.manufacturer} ${vehicle.modelName}`,
      distance: distNum,
      currentBattery,
      requiredBatteryPercent: Math.round(requiredBatteryPercent),
      remainingBatteryPercent: Math.round(remainingBatteryPercent),
      isFeasible,
      needsCharging,
      currentRange: Math.round(currentRange)
    });
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-tealLight border-t-brand-emerald"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-slateDark sm:text-3xl">
          Smart Trip Planner
        </h1>
        <p className="mt-2 text-brand-slateMuted">
          Estimate battery consumption and check trip feasibility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
           <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-base font-semibold text-brand-slateDark">Trip Details</h3>
           </div>
           <div className="p-6">
             {vehicles.length === 0 ? (
                <div className="text-center py-4">
                   <p className="text-brand-slateMuted text-sm">Please add a vehicle first to use the Trip Planner.</p>
                </div>
             ) : (
                <form onSubmit={handleCalculate} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-brand-slateDark mb-1">Select Vehicle</label>
                    <select 
                       value={selectedVehicleId} 
                       onChange={(e) => setSelectedVehicleId(e.target.value)} 
                       className="form-input"
                    >
                      {vehicles.map(v => (
                         <option key={v._id} value={v._id}>{v.manufacturer} {v.modelName} (Battery: {v.currentBatteryLevel}%)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-slateDark mb-1">Trip Distance (km)</label>
                    <input 
                       required 
                       type="number" 
                       min="1" 
                       value={distance} 
                       onChange={(e) => setDistance(e.target.value)} 
                       className="form-input text-lg py-3" 
                       placeholder="e.g. 150" 
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center py-3">
                    Calculate Trip
                  </button>
                </form>
             )}
           </div>
        </div>

        {/* Results Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
           <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-base font-semibold text-brand-slateDark">Estimation Results</h3>
           </div>
           <div className="p-6 flex-1 flex flex-col">
             {!result ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60">
                   <svg className="w-16 h-16 text-brand-slateMuted mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>
                   <p className="text-brand-slateMuted text-sm">Enter distance to see estimations</p>
                </div>
             ) : (
                <div className="space-y-6 animate-fade-in">
                   
                   {result.isFeasible ? (
                      <div className="rounded-xl border border-green-200 bg-green-50 p-4 flex gap-3">
                         <svg className="w-6 h-6 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                         <div>
                            <h4 className="font-semibold text-green-800">Trip is feasible</h4>
                            <p className="text-sm text-green-700 mt-1">Your current range ({result.currentRange} km) covers the {result.distance} km trip.</p>
                         </div>
                      </div>
                   ) : (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex gap-3">
                         <svg className="w-6 h-6 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                         <div>
                            <h4 className="font-semibold text-red-800">Trip exceeds current range</h4>
                            <p className="text-sm text-red-700 mt-1">Your current range is only {result.currentRange} km. You must charge before or during this trip.</p>
                         </div>
                      </div>
                   )}

                   {result.isFeasible && result.needsCharging && (
                      <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 flex gap-3">
                         <svg className="w-6 h-6 text-orange-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                         <div>
                            <h4 className="font-semibold text-orange-800">Charging recommended</h4>
                            <p className="text-sm text-orange-700 mt-1">You will arrive with critically low battery ({Math.max(0, result.remainingBatteryPercent)}%). Plan for a charging stop.</p>
                         </div>
                      </div>
                   )}

                   <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-4 rounded-xl text-center">
                         <p className="text-xs text-brand-slateMuted font-medium uppercase tracking-wide">Est. Consumption</p>
                         <p className="text-2xl font-bold text-brand-slateDark mt-1">{result.requiredBatteryPercent}%</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl text-center">
                         <p className="text-xs text-brand-slateMuted font-medium uppercase tracking-wide">Arrival Battery</p>
                         <p className={`text-2xl font-bold mt-1 ${result.remainingBatteryPercent < 15 ? 'text-red-600' : 'text-brand-slateDark'}`}>
                           {Math.max(0, result.remainingBatteryPercent)}%
                         </p>
                      </div>
                   </div>
                </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
}
