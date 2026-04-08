import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { incidentService } from '../services/api';
import {
  FiSearch,
  FiFilter,
  FiPlus,
  FiEye,
  FiEdit,
  FiTrash2,
  FiMapPin,
  FiCalendar,
  FiX
} from 'react-icons/fi';

const Incidents = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    severity: '',
    search: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Theft', 'Harassment', 'Bullying', 'Cyber Crime', 'Lost Items', 'Others'];

  useEffect(() => {
    fetchIncidents();
  }, [filters]);

  const fetchIncidents = async () => {
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.category) params.category = filters.category;
      if (filters.severity) params.severity = filters.severity;
      if (filters.search) params.search = filters.search;

      const res = await incidentService.getAll(params);
      setIncidents(res.data.incidents);
    } catch (error) {
      console.error('Error fetching incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this incident?')) {
      try {
        await incidentService.delete(id);
        setIncidents(incidents.filter(i => i._id !== id));
      } catch (error) {
        console.error('Error deleting incident:', error);
      }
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

  const getSeverityBadge = (severity) => {
    const badges = {
      'low': 'badge-low',
      'medium': 'badge-medium',
      'high': 'badge-high'
    };
    return badges[severity] || 'badge-medium';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const clearFilters = () => {
    setFilters({ status: '', category: '', severity: '', search: '' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {user?.role === 'student' ? 'My Incidents' :
              user?.role === 'authority' ? 'Assigned Cases' : 'All Incidents'}
          </h1>
          <p className="text-slate-400 mt-1">
            {incidents.length} {incidents.length === 1 ? 'incident' : 'incidents'} found
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn btn-secondary ${showFilters ? 'bg-indigo-500/20' : ''}`}
          >
            <FiFilter />
            Filters
          </button>
          {user?.role === 'student' && (
            <Link to="/app/incidents/new" className="btn btn-primary">
              <FiPlus />
              Report Incident
            </Link>
          )}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search incidents..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="input pl-10"
            />
          </div>

          {showFilters && (
            <>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="input md:w-40"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-review">In Review</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>

              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="input md:w-40"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={filters.severity}
                onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
                className="input md:w-36"
              >
                <option value="">All Severity</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              {(filters.status || filters.category || filters.severity) && (
                <button
                  onClick={clearFilters}
                  className="btn btn-secondary"
                >
                  <FiX />
                  Clear
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Incidents Grid */}
      {incidents.length === 0 ? (
        <div className="card text-center py-16">
          <FiSearch className="text-5xl mx-auto mb-4 text-slate-500" />
          <h3 className="text-xl font-semibold text-white mb-2">No incidents found</h3>
          <p className="text-slate-400 mb-6">
            {user?.role === 'student'
              ? 'You have not reported any incidents yet.'
              : 'No incidents match your current filters.'}
          </p>
          {user?.role === 'student' && (
            <Link to="/app/incidents/new" className="btn btn-primary inline-flex">
              <FiPlus />
              Report an Incident
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {incidents.map((incident) => (
            <div key={incident._id} className="card hover:border-indigo-500/30 group">
              <div className="flex items-start justify-between mb-4">
                <span className={`badge ${getStatusBadge(incident.status)}`}>
                  {incident.status.replace('-', ' ')}
                </span>
                <span className={`badge ${getSeverityBadge(incident.severity)}`}>
                  {incident.severity}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                {incident.title}
              </h3>

              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {incident.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <FiMapPin className="text-indigo-400" />
                  <span className="truncate">{incident.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <FiCalendar className="text-indigo-400" />
                  <span>{formatDate(incident.date)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">
                  {incident.category}
                </span>
                <div className="flex gap-2">
                  <Link
                    to={`/app/incidents/${incident._id}`}
                    className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                  >
                    <FiEye />
                  </Link>
                  {user?.role === 'admin' && (
                    <button
                      onClick={() => handleDelete(incident._id)}
                      className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Incidents;
