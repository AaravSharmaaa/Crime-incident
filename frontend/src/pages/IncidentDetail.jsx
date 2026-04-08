import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { incidentService, userService } from '../services/api';
import {
  FiArrowLeft,
  FiMapPin,
  FiCalendar,
  FiUser,
  FiMessageSquare,
  FiPaperclip,
  FiEdit,
  FiSend,
  FiUserCheck
} from 'react-icons/fi';

const IncidentDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newRemark, setNewRemark] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [authorities, setAuthorities] = useState([]);
  const [selectedAuthority, setSelectedAuthority] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchIncident();
    if (user?.role === 'admin') {
      fetchAuthorities();
    }
  }, [id]);

  const fetchIncident = async () => {
    try {
      const res = await incidentService.getById(id);
      setIncident(res.data.incident);
      setNewStatus(res.data.incident.status);
    } catch (error) {
      console.error('Error fetching incident:', error);
      navigate('/incidents');
    } finally {
      setLoading(false);
    }
  };

  const fetchAuthorities = async () => {
    try {
      const res = await userService.getAuthorities();
      setAuthorities(res.data.authorities);
    } catch (error) {
      console.error('Error fetching authorities:', error);
    }
  };

  const handleStatusUpdate = async () => {
    if (!newStatus || newStatus === incident.status) return;
    setUpdating(true);
    try {
      await incidentService.updateStatus(id, {
        status: newStatus,
        remark: newRemark || `Status updated to ${newStatus}`
      });
      fetchIncident();
      setNewRemark('');
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleAddRemark = async () => {
    if (!newRemark.trim()) return;
    setUpdating(true);
    try {
      await incidentService.addRemark(id, newRemark);
      fetchIncident();
      setNewRemark('');
    } catch (error) {
      console.error('Error adding remark:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleAssign = async () => {
    if (!selectedAuthority) return;
    setUpdating(true);
    try {
      await incidentService.assign(id, selectedAuthority);
      fetchIncident();
      setSelectedAuthority('');
    } catch (error) {
      console.error('Error assigning incident:', error);
    } finally {
      setUpdating(false);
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
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="loader"></div>
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-white mb-2">Incident not found</h2>
        <Link to="/app/incidents" className="text-indigo-400 hover:text-indigo-300">
          Go back to incidents
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <FiArrowLeft className="text-xl text-slate-400" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">{incident.title}</h1>
          <p className="text-slate-400 mt-1">
            Reported on {formatDate(incident.createdAt)}
          </p>
        </div>
        <span className={`badge ${getStatusBadge(incident.status)}`}>
          {incident.status.replace('-', ' ')}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Details */}
          <div className="card">
            <h2 className="text-lg font-semibold text-white mb-4">Incident Details</h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm text-slate-400 mb-1">Description</h3>
                <p className="text-slate-200">{incident.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <FiMapPin className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-white">{incident.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <FiCalendar className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Date</p>
                    <p className="text-white">{formatDate(incident.date)}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Category</p>
                  <span className="bg-white/10 px-3 py-1 rounded-lg text-sm text-white">
                    {incident.category}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Severity</p>
                  <span className={`badge ${getSeverityBadge(incident.severity)}`}>
                    {incident.severity}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence */}
          {incident.evidence && incident.evidence.length > 0 && (
            <div className="card">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <FiPaperclip className="text-indigo-400" />
                Evidence ({incident.evidence.length})
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {incident.evidence.map((file, index) => (
                  <a
                    key={index}
                    href={`http://localhost:5000/${file.path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    {file.mimetype?.startsWith('image/') ? (
                      <img
                        src={`http://localhost:5000/${file.path}`}
                        alt={file.originalName}
                        className="w-full h-24 object-cover rounded mb-2"
                      />
                    ) : (
                      <div className="w-full h-24 flex items-center justify-center bg-white/5 rounded mb-2">
                        <FiPaperclip className="text-3xl text-slate-400" />
                      </div>
                    )}
                    <p className="text-sm text-slate-300 truncate">{file.originalName}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Remarks */}
          <div className="card">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FiMessageSquare className="text-indigo-400" />
              Investigation Remarks ({incident.remarks?.length || 0})
            </h2>

            {incident.remarks && incident.remarks.length > 0 ? (
              <div className="space-y-4 mb-6">
                {incident.remarks.map((remark, index) => (
                  <div key={index} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                        {remark.addedBy?.name?.charAt(0) || 'A'}
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">
                          {remark.addedBy?.name || 'Authority'}
                        </p>
                        <p className="text-xs text-slate-400">
                          {formatDate(remark.addedAt)}
                        </p>
                      </div>
                    </div>
                    <p className="text-slate-300 pl-11">{remark.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 mb-6">No remarks yet.</p>
            )}

            {(user?.role === 'authority' || user?.role === 'admin') && (
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newRemark}
                  onChange={(e) => setNewRemark(e.target.value)}
                  className="input flex-1"
                  placeholder="Add a remark..."
                />
                <button
                  onClick={handleAddRemark}
                  disabled={!newRemark.trim() || updating}
                  className="btn btn-primary"
                >
                  <FiSend />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Reporter info */}
          <div className="card">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FiUser className="text-indigo-400" />
              Reporter
            </h2>
            {incident.isAnonymous && user?.role !== 'admin' ? (
              <p className="text-slate-400">Anonymous</p>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  {incident.reporter?.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <p className="font-medium text-white">{incident.reporter?.name}</p>
                  <p className="text-sm text-slate-400">{incident.reporter?.email}</p>
                </div>
              </div>
            )}
          </div>

          {/* Assigned to */}
          <div className="card">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FiUserCheck className="text-indigo-400" />
              Assigned To
            </h2>
            {incident.assignedTo ? (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-white font-semibold">
                  {incident.assignedTo.name?.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white">{incident.assignedTo.name}</p>
                  <p className="text-sm text-slate-400">{incident.assignedTo.email}</p>
                </div>
              </div>
            ) : (
              <p className="text-slate-400">Not assigned yet</p>
            )}

            {user?.role === 'admin' && (
              <div className="mt-4 pt-4 border-t border-white/5">
                <select
                  value={selectedAuthority}
                  onChange={(e) => setSelectedAuthority(e.target.value)}
                  className="input mb-2"
                >
                  <option value="">Select authority</option>
                  {authorities.map(auth => (
                    <option key={auth._id} value={auth._id}>{auth.name}</option>
                  ))}
                </select>
                <button
                  onClick={handleAssign}
                  disabled={!selectedAuthority || updating}
                  className="btn btn-primary w-full"
                >
                  Assign
                </button>
              </div>
            )}
          </div>

          {/* Update status */}
          {(user?.role === 'authority' || user?.role === 'admin') && (
            <div className="card">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <FiEdit className="text-indigo-400" />
                Update Status
              </h2>

              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="input mb-3"
              >
                <option value="pending">Pending</option>
                <option value="in-review">In Review</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>

              <button
                onClick={handleStatusUpdate}
                disabled={newStatus === incident.status || updating}
                className="btn btn-success w-full"
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IncidentDetail;
