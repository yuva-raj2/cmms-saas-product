// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './Components/LandingPage';
import Dashboard from './pages/Dashboard';

// Simple placeholder for pages we haven't built yet
const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center h-[80vh] text-gray-500">
    <h2 className="text-2xl font-medium">{title} - Coming Soon in Day 3/4</h2>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Public Landing Page (No Sidebar) */}
        <Route path="/" element={<LandingPage />} />
        
        {/* 2. Internal App (With Sidebar & Topbar) */}
        <Route>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assets" element={<Placeholder title="Digital Tracking" />} />
          <Route path="/work-orders" element={<Placeholder title="Tracking Management" />} />
          <Route path="/maintenance" element={<Placeholder title="Preventive Maintenance" />} />
          <Route path="/inventory" element={<Placeholder title="Inventory" />} />
          <Route path="/users" element={<Placeholder title="User Management" />} />
          <Route path="/settings" element={<Placeholder title="Settings" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;