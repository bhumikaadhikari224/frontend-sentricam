import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
// import { Camera } from 'lucide-react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import DashboardPage from './components/DashboardPage';
import ActiveAlertPage from './components/ActiveAlertPage';
import IncidentHistoryPage from './components/IncidentHistoryPage';
import LiveFootagePage from './components/LiveFootagePage';
import SettingsHelpPage from './components/SettingsHelpPage';


function AppLayout() {
  const navigate = useNavigate();
  return (
    <Routes>
        <Route path="/login" element={<LoginPage onNavigate={page => navigate(page === 'forgot' ? '/forgot-password' : page === 'register' ? '/register' : page === 'dashboard' ? '/dashboard' : '/login')} />} />
        <Route path="/register" element={<RegisterPage onNavigate={page => navigate(page === 'login' ? '/login' : page === 'forgot' ? '/forgot-password' : '/register')} />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage onNavigate={page => navigate(page === 'login' ? '/login' : page === 'register' ? '/register' : '/forgot-password')} />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/active-alert" element={<ActiveAlertPage />} />
        <Route path="/incident-history" element={<IncidentHistoryPage />} />
        <Route path="/live-footage" element={<LiveFootagePage />} />
        <Route path="/settings-help" element={<SettingsHelpPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}


export default App;