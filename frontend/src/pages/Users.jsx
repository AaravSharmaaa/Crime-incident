import { useState, useEffect } from 'react';
import { userService } from '../services/api';
import { 
  FiSearch, 
  FiUserPlus,
  FiEdit,
  FiTrash2,
  FiShield,
  FiUser,
  FiToggleLeft,
  FiToggleRight
} from 'react-icons/fi';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter]);

  const fetchUsers = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (roleFilter) params.role = roleFilter;
      
      const res = await userService.getAll(params);
      setUsers(res.data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await userService.updateRole(userId, newRole);
      fetchUsers();
    } catch (error) {
      console.error('Error updating role:', error);
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await userService.toggleStatus(userId);
      fetchUsers();
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.delete(userId);
        setUsers(users.filter(u => u._id !== userId));
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <FiShield className="text-purple-400" />;
      case 'authority': return <FiShield className="text-blue-400" />;
      default: return <FiUser className="text-green-400" />;
    }
  };

  const getRoleBadge = (role) => {
    const styles = {
      'admin': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'authority': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'student': 'bg-green-500/20 text-green-400 border-green-500/30'
    };
    return styles[role] || styles.student;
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-slate-400 mt-1">
            {users.length} {users.length === 1 ? 'user' : 'users'} registered
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="input md:w-40"
          >
            <option value="">All Roles</option>
            <option value="student">Students</option>
            <option value="authority">Authorities</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      {/* Users table */}
      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Department</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-white">{u.name}</p>
                        <p className="text-sm text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="text-slate-300">
                      {u.department || '-'}
                    </span>
                  </td>
                  <td>
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className={`border ${getRoleBadge(u.role)} rounded-lg px-3 py-1 text-sm font-medium bg-transparent cursor-pointer`}
                    >
                      <option value="student">Student</option>
                      <option value="authority">Authority</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => handleToggleStatus(u._id)}
                      className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium ${
                        u.isActive 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {u.isActive ? (
                        <>
                          <FiToggleRight className="text-lg" />
                          Active
                        </>
                      ) : (
                        <>
                          <FiToggleLeft className="text-lg" />
                          Inactive
                        </>
                      )}
                    </button>
                  </td>
                  <td>
                    <span className="text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(u._id)}
                      className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
