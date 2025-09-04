import React from 'react';
import { Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { useAuth } from './contexts/SupabaseContext';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { Workspace } from './pages/Workspace';
import { HomePage } from './pages/HomePage';
import { AuthRedirectHandler } from './components/AuthRedirectHandler';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { session, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-950" />; // Or a loading spinner
  }
  return session ? children : <Navigate to="/auth" />;
};

const WorkspaceWrapper = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    if (!projectId) return <Navigate to="/dashboard" />;
    return (
        <Workspace
            projectId={projectId}
            projectName="Sarah & Mike Wedding" // This would be fetched based on projectId
            onBack={() => navigate('/dashboard')}
        />
    );
}

function App() {
  const { session, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-950" />; // Or a loading spinner
  }

  return (
    <ThemeProvider>
      <AuthRedirectHandler />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={session ? <Navigate to="/dashboard" /> : <AuthPage />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/workspace/:projectId" 
            element={
              <ProtectedRoute>
                <WorkspaceWrapper />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
