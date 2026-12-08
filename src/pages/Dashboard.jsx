import { 
  Activity, AlertTriangle, CheckCircle, Clock, 
  TrendingUp, TrendingDown 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar 
} from 'recharts';

// Mock Data for Charts
const telemetryData = [
  { time: '08:00', temp: 45, vibration: 2.1 },
  { time: '10:00', temp: 48, vibration: 2.3 },
  { time: '12:00', temp: 52, vibration: 3.5 },
  { time: '14:00', temp: 55, vibration: 4.2 },
  { time: '16:00', temp: 50, vibration: 2.8 },
  { time: '18:00', temp: 46, vibration: 2.0 },
];

const workOrderData = [
  { day: 'Mon', completed: 12, pending: 4 },
  { day: 'Tue', completed: 15, pending: 2 },
  { day: 'Wed', completed: 10, pending: 6 },
  { day: 'Thu', completed: 18, pending: 1 },
  { day: 'Fri', completed: 14, pending: 3 },
];

// KPI Card Component
const KpiCard = ({ title, value, change, icon: Icon, isPositive }) => (
  <div className="bg-[#111111] border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-gray-800/50 rounded-lg">
        <Icon className="w-5 h-5 text-teal-400" />
      </div>
      <span className={`flex items-center text-xs font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
        {change}
      </span>
    </div>
    <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-white">{value}</p>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Management Console</h1>
        <p className="text-gray-400 text-sm mt-1">Real-time overview of plant operations and machinery health.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Overall Equipment Effectiveness" value="87.4%" change="+2.1%" icon={Activity} isPositive={true} />
        <KpiCard title="Active Alerts" value="3" change="-1" icon={AlertTriangle} isPositive={true} />
        <KpiCard title="Completed Work Orders" value="142" change="+12%" icon={CheckCircle} isPositive={true} />
        <KpiCard title="Avg. Repair Time (MTTR)" value="45m" change="+5m" icon={Clock} isPositive={false} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Telemetry Chart */}
        <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">CNC Machine #04 - Live Telemetry</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="temp" stroke="#2dd4bf" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="vibration" stroke="#f87171" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Work Orders Chart */}
        <div className="bg-[#111111] border border-gray-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Work Order Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workOrderData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="day" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }} />
                <Bar dataKey="completed" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#f87171" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-[#111111] border border-gray-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h3 className="text-lg font-semibold text-white">Recent Work Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#0a0a0a] text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Asset</th>
                <th className="px-6 py-3">Issue</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {[
                { id: 'WO-1042', asset: 'CNC Machine #04', issue: 'Spindle Vibration High', priority: 'Critical', status: 'In Progress' },
                { id: 'WO-1041', asset: 'Conveyor Belt A', issue: 'Routine Lubrication', priority: 'Low', status: 'Completed' },
                { id: 'WO-1040', asset: 'Packaging Unit 2', issue: 'Sensor Calibration', priority: 'Medium', status: 'Pending' },
              ].map((row) => (
                <tr key={row.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{row.id}</td>
                  <td className="px-6 py-4 text-gray-300">{row.asset}</td>
                  <td className="px-6 py-4 text-gray-300">{row.issue}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      row.priority === 'Critical' ? 'bg-red-500/10 text-red-400' :
                      row.priority === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-green-500/10 text-green-400'
                    }`}>{row.priority}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}