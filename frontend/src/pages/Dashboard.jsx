import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { incidentService } from '../services/api';
import {
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiAlertTriangle,
  FiTrendingUp,
  FiPlus,
  FiEye,
  FiMapPin,
  FiXCircle
} from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentIncidents, setRecentIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const incidentsRes = await incidentService.getAll();
      setRecentIncidents(incidentsRes.data.incidents.slice(0, 5));

      if (user?.role === 'admin') {
        const statsRes = await incidentService.getStats();
        setStats(statsRes.data.stats);
      } else {
        // Calculate stats for student/authority
        const incidents = incidentsRes.data.incidents;
        setStats({
          total: incidents.length,
          pending: incidents.filter(i => i.status === 'pending').length,
          inReview: incidents.filter(i => i.status === 'in-review').length,
          resolved: incidents.filter(i => i.status === 'resolved').length,
          rejected: incidents.filter(i => i.status === 'rejected').length
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'pending': 'badge-pending',
      'in-review': 'badge-in-review',
      'resolved': 'badge-resolved',
      'rejected': 'badge-rejected'
    };
    return badges[status] || 'badge-pending';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'];
  const statusData = stats ? [
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
    { name: 'In Review', value: stats.inReview, color: '#3b82f6' },
    { name: 'Resolved', value: stats.resolved, color: '#10b981' },
    { name: 'Rejected', value: stats.rejected, color: '#ef4444' }
  ] : [];

  const categoryData = stats?.byCategory?.map(cat => ({
    name: cat._id,
    count: cat.count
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
      {/* Welcome section */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2" style={{ color: 'var(--text-main)' }}>
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
          {user?.role === 'admin'
            ? 'Here\'s an overview of campus incidents'
            : user?.role === 'authority'
              ? 'Review and manage your assigned cases'
              : 'Track your reported incidents and their status'}
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Total Incidents</p>
              <p className="text-xl sm:text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{stats?.total || 0}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
              <FiFileText className="text-xl sm:text-2xl text-indigo-400" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Pending</p>
              <p className="text-xl sm:text-3xl font-bold text-yellow-400">{stats?.pending || 0}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
              <FiClock className="text-xl sm:text-2xl text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-muted)' }}>In Review</p>
              <p className="text-xl sm:text-3xl font-bold text-blue-400">{stats?.inReview || 0}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <FiAlertTriangle className="text-xl sm:text-2xl text-blue-400" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Resolved</p>
              <p className="text-xl sm:text-3xl font-bold text-green-400">{stats?.resolved || 0}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <FiCheckCircle className="text-xl sm:text-2xl text-green-400" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Rejected</p>
              <p className="text-xl sm:text-3xl font-bold text-red-400">{stats?.rejected || 0}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
              <FiXCircle className="text-xl sm:text-2xl text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Recent Incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Status distribution chart */}
        {stats && stats.total > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-main)' }}>Status Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    color: 'var(--text-main)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              {statusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }}></div>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category chart (Admin only) */}
        {user?.role === 'admin' && categoryData.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-main)' }}>By Category</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={categoryData}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  axisLine={{ stroke: '#334155' }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    color: 'var(--text-main)'
                  }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Hotspots (Admin only) */}
        {user?.role === 'admin' && stats?.hotspots && stats.hotspots.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-main)' }}>Incident Hotspots</h3>
            <div className="space-y-3">
              {stats.hotspots.map((hotspot, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--glass-light-bg)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                      <FiMapPin className="text-red-400" />
                    </div>
                    <span style={{ color: 'var(--text-main)' }}>{hotspot._id}</span>
                  </div>
                  <span className="font-semibold" style={{ color: 'var(--text-main)' }}>{hotspot.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent incidents */}
        <div className={`card ${user?.role === 'admin' ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-base sm:text-lg font-semibold" style={{ color: 'var(--text-main)' }}>Recent Incidents</h3>
            <div className="flex gap-2">
              {user?.role === 'student' && (
                <Link to="/app/incidents/new" className="btn btn-primary text-sm py-2 px-3">
                  <FiPlus className="text-lg" />
                  Report New
                </Link>
              )}
              <Link to="/app/incidents" className="btn btn-secondary text-sm py-2 px-3">
                <FiEye className="text-lg" />
                View All
              </Link>
            </div>
          </div>

          {recentIncidents.length === 0 ? (
            <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
              <FiFileText className="text-4xl mx-auto mb-3 opacity-50" />
              <p>No incidents found</p>
              {user?.role === 'student' && (
                <Link to="/app/incidents/new" className="text-indigo-400 hover:text-indigo-300 text-sm">
                  Report your first incident
                </Link>
              )}
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {recentIncidents.map((incident) => (
                    <tr key={incident._id}>
                      <td>
                        <p className="font-medium" style={{ color: 'var(--text-main)' }}>{incident.title}</p>
                        <p className="text-sm truncate max-w-xs" style={{ color: 'var(--text-muted)' }}>
                          {incident.location}
                        </p>
                      </td>
                      <td>
                        <span style={{ color: 'var(--text-main)' }}>{incident.category}</span>
                      </td>
                      <td>
                        <span style={{ color: 'var(--text-muted)' }}>{formatDate(incident.date)}</span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadge(incident.status)}`}>
                          {incident.status.replace('-', ' ')}
                        </span>
                      </td>
                      <td>
                        <Link
                          to={`/app/incidents/${incident._id}`}
                          className="text-indigo-400 hover:text-indigo-300"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
