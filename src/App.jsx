import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import SignUp from './pages/SignUp';

import FreelancerLayout from './components/layout/FreelancerLayout';
import ClientLayout from './components/layout/ClientLayout';

import FreelancerDashboard from './pages/FreelancerDashboard';
import FreelancerProfile from './pages/FreelancerProfile';
import Jobs from './pages/Jobs';
import Applications from './pages/Applications';
import SavedJobs from './pages/SavedJobs';
import Tokens from './pages/Tokens';
import Messages from './pages/messages';
import AIAssistant from './pages/AIAssistant';
import Settings from './pages/Settings';
import ClientDashboard from './pages/ClientDashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      <Route element={<FreelancerLayout />}>
        <Route path="/dashboard" element={<FreelancerDashboard />} />
        <Route path="/profile" element={<FreelancerProfile />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/saved-jobs" element={<SavedJobs />} />
        <Route path="/tokens" element={<Tokens />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route element={<ClientLayout />}>
        <Route path="/client-dashboard" element={<ClientDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
