import { useState } from 'react';

// Synthetic demo data
const SYNTHETIC_CENTRES = [
  { id: 1, name: 'EcoPilot Fast Charge & Service - North', phone: '+91 98765 43210', distance: '1.2' },
  { id: 2, name: 'Green Mobility Support Centre', phone: '+91 98765 43211', distance: '3.5' },
  { id: 3, name: 'EV Rescue Network Hub', phone: '+91 98765 43212', distance: '4.8' },
];

export default function EmergencySupportPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);
  const [centres, setCentres] = useState([]);

  const findNearbySupport = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // We have the coords, but for demo we just show the synthetic data
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        
        // Simulate network delay
        setTimeout(() => {
          setCentres(SYNTHETIC_CENTRES);
          setLoading(false);
        }, 800);
      },
      (err) => {
        let errorMsg = 'An unknown error occurred.';
        if (err.code === 1) errorMsg = 'Location access denied. Please allow location permissions to find nearby support.';
        if (err.code === 2) errorMsg = 'Position unavailable. Please try again later.';
        if (err.code === 3) errorMsg = 'Location request timed out.';
        
        setError(errorMsg);
        setLoading(false);
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8 max-w-4xl mx-auto">
      <div className="text-center sm:text-left">
        <h1 className="text-2xl font-bold tracking-tight text-brand-slateDark sm:text-3xl">
          Emergency Support
        </h1>
        <p className="mt-2 text-brand-slateMuted">
          Find nearby EV service centres and charging hubs when you need immediate assistance.
        </p>
      </div>

      {!location && !loading && (
        <div className="rounded-3xl bg-gradient-to-br from-brand-slateBg to-brand-tealLight p-8 sm:p-12 text-center shadow-inner border border-slate-200">
           <div className="mx-auto w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-brand-emerald">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
           </div>
           <h2 className="text-xl font-bold text-brand-slateDark mb-2">Locate Support Centres</h2>
           <p className="text-brand-slateMuted mb-8 max-w-md mx-auto">
             Allow EcoPilot to access your current location to find the nearest emergency EV support and charging infrastructure.
           </p>
           <button onClick={findNearbySupport} className="btn-primary px-8 py-3 text-base shadow-lg shadow-brand-emerald/30">
              Use My Current Location
           </button>
        </div>
      )}

      {loading && (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center flex flex-col items-center justify-center">
           <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-tealLight border-t-brand-emerald mb-4"></div>
           <p className="text-brand-slateDark font-medium">Acquiring GPS coordinates...</p>
           <p className="text-brand-slateMuted text-sm mt-1">Searching for nearby support centres</p>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 flex items-start gap-4">
           <div className="text-red-500 shrink-0">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
           </div>
           <div>
              <h3 className="text-red-800 font-bold">Location Error</h3>
              <p className="text-red-700 text-sm mt-1 mb-4">{error}</p>
              <button onClick={findNearbySupport} className="text-sm font-medium bg-white text-red-600 px-4 py-2 rounded border border-red-200 hover:bg-red-50">Try Again</button>
           </div>
        </div>
      )}

      {location && !loading && centres.length > 0 && (
        <div className="space-y-4 animate-fade-in">
           <div className="rounded-lg bg-blue-50 border border-blue-100 p-3 mb-6">
              <p className="text-xs text-blue-800 text-center flex justify-center items-center gap-2">
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                 Demo support centres — information shown for demonstration purposes.
              </p>
           </div>

           <p className="text-sm text-brand-slateMuted font-medium px-1">Found {centres.length} support centres near your location:</p>
           
           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {centres.map(centre => (
                 <div key={centre.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-tealLight transition-colors">
                    <h3 className="font-bold text-brand-slateDark mb-1">{centre.name}</h3>
                    <p className="text-sm text-brand-emerald font-medium mb-4">{centre.distance} km away</p>
                    
                    <div className="flex gap-2">
                       <button className="flex-1 bg-brand-slateBg text-brand-slateDark font-semibold text-sm py-2 rounded-lg hover:bg-slate-200 flex items-center justify-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                          Call
                       </button>
                       <button className="flex-1 bg-brand-emerald text-white font-semibold text-sm py-2 rounded-lg hover:bg-brand-tealDark flex items-center justify-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>
                          Directions
                       </button>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
}
