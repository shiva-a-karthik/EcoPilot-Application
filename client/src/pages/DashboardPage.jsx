import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [vehiclesRes, maintenanceRes] = await Promise.all([
          api.vehicles.getAll(),
          api.maintenance.getAll()
        ]);
        setVehicles(vehiclesRes.vehicles || []);
        setMaintenance(maintenanceRes.records || []);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-tealLight border-t-brand-emerald"></div>
      </div>
    );
  }

  const primaryVehicle = vehicles.length > 0 ? vehicles[0] : null;
  const upcomingMaintenance = maintenance.filter(m => m.status === 'Scheduled' || m.status === 'Due' || m.status === 'Overdue').slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-slateDark sm:text-3xl">
          Welcome back, {currentUser?.fullName?.split(' ')[0]} ⚡
        </h1>
        <p className="mt-2 text-brand-slateMuted">
          Here is your EcoPilot summary.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* User Summary Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-brand-slateDark">Profile Summary</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-brand-slateMuted">Name</dt>
              <dd className="font-medium text-brand-slateDark">{currentUser?.fullName}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-brand-slateMuted">City</dt>
              <dd className="font-medium text-brand-slateDark">{currentUser?.city || 'Not specified'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-brand-slateMuted">EV Status</dt>
              <dd className="font-medium text-brand-slateDark">{currentUser?.ownsEV ? 'Owner' : 'Enthusiast'}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <Link to="/profile" className="text-sm font-medium text-brand-emerald hover:text-brand-tealDark">
              View full profile &rarr;
            </Link>
          </div>
        </div>

        {/* Vehicle Summary Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold text-brand-slateDark">My Vehicle</h2>
          {primaryVehicle ? (
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xl font-bold text-brand-emerald">{primaryVehicle.manufacturer} {primaryVehicle.modelName}</p>
                  <p className="text-sm text-brand-slateMuted">{primaryVehicle.registrationNumber}</p>
                </div>
                <div className="flex gap-4">
                   <div className="text-center rounded-xl bg-slate-50 p-3 min-w-[100px]">
                      <p className="text-xs text-brand-slateMuted uppercase font-semibold tracking-wider">Battery</p>
                      <p className="text-xl font-bold text-brand-slateDark">{primaryVehicle.currentBatteryLevel}%</p>
                   </div>
                   <div className="text-center rounded-xl bg-slate-50 p-3 min-w-[100px]">
                      <p className="text-xs text-brand-slateMuted uppercase font-semibold tracking-wider">Est. Range</p>
                      <p className="text-xl font-bold text-brand-slateDark">{Math.round(primaryVehicle.estimatedRange * (primaryVehicle.currentBatteryLevel / 100))} km</p>
                   </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
              <p className="text-brand-slateMuted">No vehicles added yet.</p>
              <Link to="/vehicles" className="mt-3 inline-block rounded-lg bg-brand-emerald px-4 py-2 text-sm font-medium text-white hover:bg-brand-tealDark">
                Add a Vehicle
              </Link>
            </div>
          )}
          {vehicles.length > 0 && (
             <div className="mt-6">
                <Link to="/vehicles" className="text-sm font-medium text-brand-emerald hover:text-brand-tealDark">
                  Manage vehicles &rarr;
                </Link>
             </div>
          )}
        </div>
      </div>

      {/* Maintenance Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
           <h2 className="text-lg font-semibold text-brand-slateDark">Upcoming Maintenance</h2>
           <Link to="/maintenance" className="text-sm font-medium text-brand-emerald hover:text-brand-tealDark">
              View all &rarr;
           </Link>
        </div>
        {upcomingMaintenance.length > 0 ? (
          <ul className="divide-y divide-slate-100">
            {upcomingMaintenance.map((record) => (
              <li key={record._id} className="flex justify-between py-3">
                 <div>
                    <p className="text-sm font-medium text-brand-slateDark">{record.maintenanceType}</p>
                    <p className="text-xs text-brand-slateMuted">{record.vehicleId?.modelName || 'Vehicle'} • {new Date(record.date).toLocaleDateString()}</p>
                 </div>
                 <div>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold
                      ${record.status === 'Overdue' ? 'bg-red-100 text-red-800' : ''}
                      ${record.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : ''}
                      ${record.status === 'Due' ? 'bg-orange-100 text-orange-800' : ''}
                    `}>
                      {record.status}
                    </span>
                 </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-brand-slateMuted py-4 text-center">No upcoming maintenance scheduled.</p>
        )}
      </div>
    </div>
  );
}
