import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Navigation Components
import Sidebar from './components/navigation/Sidebar';
import TopBar from './components/navigation/TopBar';
import { PageLoadingSpinner } from './components/common/LoadingSpinner';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import VehiclesPage from './pages/VehiclesPage';
import MaintenancePage from './pages/MaintenancePage';
import DocumentsPage from './pages/DocumentsPage';
import TripPlannerPage from './pages/TripPlannerPage';
import KnowledgeHubPage from './pages/KnowledgeHubPage';
import EmergencySupportPage from './pages/EmergencySupportPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';

/**
 * AdminRoute — Protects routes that require admin role.
 */
function AdminRoute({ children }) {
  const { currentUser, loading } = useAuth();
  
  if (loading) return <PageLoadingSpinner />;
  
  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
}

/**
 * ProtectedLayout — Wraps authenticated routes with Sidebar and TopBar.
 * Phase 1: Renders the layout unconditionally since there's no real auth yet.
 * Phase 2: Add authentication checks and redirect to /login if unauthenticated.
 */
function ProtectedLayout({ children }) {
  const { currentUser, loading, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change (for mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  if (loading) {
    return <PageLoadingSpinner />;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = async () => {
    await logout();
    // Redirect to configurable public landing page URL
    const publicUrl = import.meta.env.VITE_PUBLIC_URL || 'http://localhost:3000/';
    window.location.href = publicUrl;
  };

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        user={currentUser}
        onLogout={handleLogout}
      />
      <main className="app-main">
        <TopBar
          onMenuOpen={() => setIsSidebarOpen(true)}
          user={currentUser}
        />
        <div className="app-content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return <PageLoadingSpinner />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Routes (Wrapped in layout) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedLayout>
            <DashboardPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/vehicles"
        element={
          <ProtectedLayout>
            <VehiclesPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/maintenance"
        element={
          <ProtectedLayout>
            <MaintenancePage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/documents"
        element={
          <ProtectedLayout>
            <DocumentsPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/trip-planner"
        element={
          <ProtectedLayout>
            <TripPlannerPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/knowledge"
        element={
          <ProtectedLayout>
            <KnowledgeHubPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/emergency"
        element={
          <ProtectedLayout>
            <EmergencySupportPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedLayout>
            <ProfilePage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <ProtectedLayout>
              <AdminDashboardPage />
            </ProtectedLayout>
          </AdminRoute>
        }
      />

      {/* Fallback routing */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
