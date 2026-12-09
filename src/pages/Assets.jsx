import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MoreVertical } from 'lucide-react';

// Mock Data for our machines
const mockAssets = [
  { id: 'AST-001', name: 'CNC Machine #04', category: 'Machining', location: 'Floor A', status: 'Operational', temp: 42 },
  { id: 'AST-002', name: 'Packaging Unit 2', category: 'Packaging', location: 'Floor B', status: 'Warning', temp: 65 },
  { id: 'AST-003', name: 'Conveyor Belt A', category: 'Logistics', location: 'Floor A', status: 'Critical', temp: 85 },
  { id: 'AST-004', name: 'Hydraulic Press', category: 'Forming', location: 'Floor C', status: 'Operational', temp: 38 },
  { id: 'AST-005', name: 'Food Mixer X1', category: 'Food Tech', location: 'Clean Room', status: 'Operational', temp: 22 },
];

const getStatusColor = (status) => {
  switch(status) {
    case 'Operational': return 'bg-green-500/10 text-green-400 border-green-500/20';
    case 'Warning': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
    case 'Critical': return 'bg-red-500/10 text-red-400 border-red-500/20';
    default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
};

export default function Assets() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAssets = mockAssets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Digital Tracking</h1>
          <p className="text-gray-400 text-sm mt-1">Monitor and manage all factory assets.</p>
        </div>
        <button className="bg-teal-500 hover:bg-teal-400 text-black px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
          + Add New Asset
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search assets by name or ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111111] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-teal-500/50 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 bg-[#111111] border border-gray-800 px-4 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-gray-800 transition-colors">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      {/* Assets Table */}
      <div className="bg-[#111111] border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#0a0a0a] text-gray-400 uppercase text-xs border-b border-gray-800">
              <tr>
                <th className="px-6 py-4">Asset ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Temp (°C)</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-500">{asset.id}</td>
                  <td className="px-6 py-4 font-medium text-white">{asset.name}</td>
                  <td className="px-6 py-4 text-gray-300">{asset.category}</td>
                  <td className="px-6 py-4 text-gray-300">{asset.location}</td>
                  <td className="px-6 py-4 text-gray-300">{asset.temp}°C</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(asset.status)}`}>
                      {asset.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {/* Link to the Digital Twin page */}
                    <Link to={`/assets/${asset.id}`} className="text-teal-400 hover:text-teal-300 text-xs font-semibold">
                      View Twin →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}