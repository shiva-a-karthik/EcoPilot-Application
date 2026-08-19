import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  return (
    <div className="space-y-6 animate-fade-in pb-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-slateDark sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-brand-slateMuted">
          View and manage your account details.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
           <h3 className="text-base font-semibold text-brand-slateDark">Personal Information</h3>
        </div>
        <div className="p-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-8">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">Full name</dt>
              <dd className="mt-1 text-sm text-brand-slateDark">{currentUser.fullName}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">Email address</dt>
              <dd className="mt-1 text-sm text-brand-slateDark">{currentUser.email}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">City</dt>
              <dd className="mt-1 text-sm text-brand-slateDark">{currentUser.city || '-'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">Role</dt>
              <dd className="mt-1 text-sm text-brand-slateDark capitalize">{currentUser.role}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
           <h3 className="text-base font-semibold text-brand-slateDark">EV Preferences</h3>
        </div>
        <div className="p-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-8">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">EV Ownership Status</dt>
              <dd className="mt-1 text-sm text-brand-slateDark">{currentUser.ownsEV ? 'Owner' : 'Enthusiast'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">Primary Usage</dt>
              <dd className="mt-1 text-sm text-brand-slateDark">{currentUser.primaryUsage}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-brand-slateMuted">Preferred Vehicle Type</dt>
              <dd className="mt-1 text-sm text-brand-slateDark">{currentUser.preferredVehicleType}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
