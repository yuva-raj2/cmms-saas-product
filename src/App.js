import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './Components/LandingPage';
import AppLayout from './Components/AppLayout';
import Dashboard from './pages/Dashboard';
import Assets from './pages/Assets';
import AssetDetail from './pages/AssetDetail';

const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center h-[80vh] text-gray-500">
    <h2 className="text-2xl font-medium">{title} - Coming Soon</h2>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assets" element={<Assets />} />
          {/* Dynamic route for the 3D Twin page */}
          <Route path="/assets/:id" element={<AssetDetail />} /> 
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