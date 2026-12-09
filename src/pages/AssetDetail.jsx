import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Activity, Thermometer, Zap, AlertTriangle } from 'lucide-react';
import DigitalTwin from '../Components/DigitalTwin';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function AssetDetail() {
  const { id } = useParams();
  
  // Simulate live IoT data
  const [telemetry, setTelemetry] = useState({ temp: 42, vibration: 2.1, power: 120 });
  const [history, setHistory] = useState(Array(20).fill(0).map((_, i) => ({ time: i, temp: 40 + Math.random() * 5 })));
  const [status, setStatus] = useState('Operational');

  // Simulate WebSocket data stream
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random fluctuating data
      const newTemp = 35 + Math.random() * 50; // Random temp between 35 and 85
      const newVib = 1.5 + Math.random() * 3;
      
      setTelemetry({ temp: newTemp, vibration: newVib, power: 110 + Math.random() * 20 });
      
      // Update history chart
      setHistory(prev => {
        const newHistory = [...prev.slice(1), { time: Date.now(), temp: newTemp }];
        return newHistory;
      });

      // Determine Status based on temperature
      if (newTemp > 70) setStatus('Critical');
      else if (newTemp > 55) setStatus('Warning');
      else setStatus('Operational');

    }, 2000); // Updates every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // Determine 3D model color based on status
  const getModelColor = () => {
    if (status === 'Critical') return '#ef4444'; // Red
    if (status === 'Warning') return '#eab308';  // Yellow
    return '#2dd4bf';                           // Teal
  };

  const getStatusColor = () => {
    if (status === 'Critical') return 'text-red-400 bg-red-500/10 border-red-500/20';
    if (status === 'Warning') return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    return 'text-green-400 bg-green-500/10 border-green-500/20';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/assets" className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">CNC Machine #04 <span className="text-gray-500 text-lg font-normal">({id})</span></h1>
          <div className="flex items-center gap-3 mt-1">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-2 ${getStatusColor()}`}>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
              {status}
            </span>
            <span className="text-xs text-gray-500">Last updated: Just now</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Digital Twin View */}
        <div className="lg:col-span-2 space-y-4">
          <DigitalTwin statusColor={getModelColor()} />
          
          {/* Live Telemetry Chart */}
          <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Temperature History (Live)</h3>
              <Activity className="w-5 h-5 text-teal-400" />
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history}>
                  <XAxis dataKey="time" hide />
                  <YAxis domain={[30, 90]} stroke="#666" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="temp" stroke={getModelColor()} strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Live Stats Panel */}
        <div className="space-y-4">
          <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">Live Telemetry</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-800/50 rounded-lg"><Thermometer className="w-5 h-5 text-teal-400" /></div>
                  <span className="text-sm text-gray-300">Temperature</span>
                </div>
                <span className="text-xl font-bold text-white">{telemetry.temp.toFixed(1)}°C</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-800/50 rounded-lg"><Activity className="w-5 h-5 text-teal-400" /></div>
                  <span className="text-sm text-gray-300">Vibration</span>
                </div>
                <span className="text-xl font-bold text-white">{telemetry.vibration.toFixed(2)} mm/s</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-800/50 rounded-lg"><Zap className="w-5 h-5 text-teal-400" /></div>
                  <span className="text-sm text-gray-300">Power Draw</span>
                </div>
                <span className="text-xl font-bold text-white">{telemetry.power.toFixed(0)} kW</span>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">AI Insights</h3>
            {status === 'Critical' ? (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <div className="flex items-center gap-2 text-red-400 font-semibold mb-2">
                  <AlertTriangle className="w-4 h-4" /> Critical Anomaly Detected
                </div>
                <p className="text-sm text-gray-300">High temperature and vibration detected. AI suggests checking spindle bearing lubrication immediately.</p>
              </div>
            ) : (
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-sm text-gray-300">All systems operating within normal parameters. Next scheduled maintenance in 48 hours.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}