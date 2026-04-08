import { useState, useEffect } from 'react';
import { incidentService } from '../services/api';
import { 
  FiTrendingUp, 
  FiCalendar,
  FiDownload
} from 'react-icons/fi';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area
} from 'recharts';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('year');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await incidentService.getStats();
      setStats(res.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = {
    status: ['#f59e0b', '#3b82f6', '#10b981'],
    category: ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#84cc16'],
    severity: ['#22c55e', '#f59e0b', '#ef4444']
  };

  const statusData = stats ? [
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
    { name: 'In Review', value: stats.inReview, color: '#3b82f6' },
    { name: 'Resolved', value: stats.resolved, color: '#10b981' }
  ] : [];

  const categoryData = stats?.byCategory?.map((cat, index) => ({
    name: cat._id,
    count: cat.count,
    color: COLORS.category[index % COLORS.category.length]
  })) || [];

  const severityData = stats?.bySeverity?.map((sev, index) => ({
    name: sev._id.charAt(0).toUpperCase() + sev._id.slice(1),
    count: sev.count
  })) || [];

  const monthlyData = stats?.monthlyIncidents?.map(item => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][item._id - 1],
    incidents: item.count
  })) || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-slate-400 mt-1">
            Comprehensive overview of campus incidents
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="stat-card bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
          <p className="text-slate-400 text-sm">Total Incidents</p>
          <p className="text-3xl font-bold text-white mt-1">{stats?.total || 0}</p>
          <div className="flex items-center gap-1 mt-2 text-indigo-400 text-sm">
            <FiTrendingUp />
            <span>All time</span>
          </div>
        </div>

        <div className="stat-card bg-gradient-to-br from-yellow-500/20 to-orange-500/20">
          <p className="text-slate-400 text-sm">Pending</p>
          <p className="text-3xl font-bold text-yellow-400 mt-1">{stats?.pending || 0}</p>
          <div className="w-full bg-white/10 rounded-full h-2 mt-3">
            <div 
              className="bg-yellow-400 h-2 rounded-full" 
              style={{ width: `${(stats?.pending / stats?.total) * 100 || 0}%` }}
            ></div>
          </div>
        </div>

        <div className="stat-card bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
          <p className="text-slate-400 text-sm">In Review</p>
          <p className="text-3xl font-bold text-blue-400 mt-1">{stats?.inReview || 0}</p>
          <div className="w-full bg-white/10 rounded-full h-2 mt-3">
            <div 
              className="bg-blue-400 h-2 rounded-full" 
              style={{ width: `${(stats?.inReview / stats?.total) * 100 || 0}%` }}
            ></div>
          </div>
        </div>

        <div className="stat-card bg-gradient-to-br from-green-500/20 to-emerald-500/20">
          <p className="text-slate-400 text-sm">Resolved</p>
          <p className="text-3xl font-bold text-green-400 mt-1">{stats?.resolved || 0}</p>
          <div className="w-full bg-white/10 rounded-full h-2 mt-3">
            <div 
              className="bg-green-400 h-2 rounded-full" 
              style={{ width: `${(stats?.resolved / stats?.total) * 100 || 0}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Trend */}
        <div className="card lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Incident Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#334155' }}
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#334155' }}
              />
              <Tooltip 
                contentStyle={{ 
                  background: '#1e293b', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="incidents" 
                stroke="#6366f1" 
                strokeWidth={2}
                fill="url(#colorIncidents)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  background: '#1e293b', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: item.color }}></div>
                <span className="text-sm text-slate-400">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">By Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData} layout="vertical">
              <XAxis 
                type="number"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={{ stroke: '#334155' }}
              />
              <YAxis 
                dataKey="name" 
                type="category"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                axisLine={{ stroke: '#334155' }}
                width={80}
              />
              <Tooltip 
                contentStyle={{ 
                  background: '#1e293b', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Severity Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">By Severity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={severityData}>
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#334155' }}
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#334155' }}
              />
              <Tooltip 
                contentStyle={{ 
                  background: '#1e293b', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {severityData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS.severity[index % COLORS.severity.length]} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Hotspots */}
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">Top Incident Hotspots</h3>
          <div className="space-y-3">
            {stats?.hotspots?.map((hotspot, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center text-sm font-bold text-red-400">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{hotspot._id}</p>
                  <div className="w-full bg-white/10 rounded-full h-2 mt-1">
                    <div 
                      className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full" 
                      style={{ width: `${(hotspot.count / stats.hotspots[0].count) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-slate-400 font-medium">{hotspot.count}</span>
              </div>
            ))}
            {(!stats?.hotspots || stats.hotspots.length === 0) && (
              <p className="text-slate-400 text-center py-8">No data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
