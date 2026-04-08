import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { incidentService } from '../services/api';
import { 
  FiFileText, 
  FiMapPin, 
  FiCalendar, 
  FiAlertTriangle,
  FiUpload,
  FiX,
  FiCheck,
  FiEyeOff
} from 'react-icons/fi';

const NewIncident = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    severity: 'medium',
    isAnonymous: false
  });
  const [evidence, setEvidence] = useState([]);
  const [previews, setPreviews] = useState([]);

  const categories = ['Theft', 'Harassment', 'Bullying', 'Cyber Crime', 'Lost Items', 'Others'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setEvidence(prev => [...prev, ...files]);

    // Create previews
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviews(prev => [...prev, { name: file.name, url: e.target.result, type: 'image' }]);
        };
        reader.readAsDataURL(file);
      } else {
        setPreviews(prev => [...prev, { name: file.name, type: 'file' }]);
      }
    });
  };

  const removeFile = (index) => {
    setEvidence(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = {
        ...formData,
        evidence: evidence
      };

      await incidentService.create(data);
      setSuccess(true);
      setTimeout(() => {
        navigate('/incidents');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit incident');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center animate-fadeIn">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <FiCheck className="text-4xl text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Incident Reported Successfully!</h2>
          <p className="text-slate-400">Redirecting to your incidents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Report an Incident</h1>
        <p className="text-slate-400">
          Fill in the details below. Your report will be reviewed by authorities.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
            {error}
          </div>
        )}

        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FiFileText className="text-indigo-400" />
            Basic Information
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Incident Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input"
                placeholder="Brief title of the incident"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input"
                required
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input min-h-32"
                placeholder="Provide a detailed description of the incident..."
                required
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FiMapPin className="text-indigo-400" />
            Location & Time
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="input"
                placeholder="e.g., Library, Hostel Block A"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Date of Incident *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="input"
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FiAlertTriangle className="text-indigo-400" />
            Severity Level
          </h2>

          <div className="grid grid-cols-3 gap-4">
            {['low', 'medium', 'high'].map((level) => (
              <label
                key={level}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  formData.severity === level
                    ? level === 'low' ? 'border-green-500 bg-green-500/10' :
                      level === 'medium' ? 'border-yellow-500 bg-yellow-500/10' :
                      'border-red-500 bg-red-500/10'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <input
                  type="radio"
                  name="severity"
                  value={level}
                  checked={formData.severity === level}
                  onChange={handleChange}
                  className="sr-only"
                />
                <span className={`block text-center font-medium capitalize ${
                  formData.severity === level 
                    ? level === 'low' ? 'text-green-400' :
                      level === 'medium' ? 'text-yellow-400' :
                      'text-red-400'
                    : 'text-slate-400'
                }`}>
                  {level}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FiUpload className="text-indigo-400" />
            Evidence (Optional)
          </h2>

          <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center">
            <input
              type="file"
              id="evidence"
              multiple
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="evidence" className="cursor-pointer">
              <FiUpload className="text-4xl text-slate-400 mx-auto mb-3" />
              <p className="text-slate-300 mb-1">Click to upload files</p>
              <p className="text-sm text-slate-500">Images or PDF files (max 10MB each)</p>
            </label>
          </div>

          {previews.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              {previews.map((preview, index) => (
                <div key={index} className="relative group">
                  {preview.type === 'image' ? (
                    <img
                      src={preview.url}
                      alt={preview.name}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-24 bg-white/5 rounded-lg flex items-center justify-center">
                      <FiFileText className="text-2xl text-slate-400" />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiX className="text-sm" />
                  </button>
                  <p className="text-xs text-slate-400 mt-1 truncate">{preview.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="isAnonymous"
              checked={formData.isAnonymous}
              onChange={handleChange}
              className="w-5 h-5 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500"
            />
            <div className="flex items-center gap-2">
              <FiEyeOff className="text-slate-400" />
              <div>
                <span className="text-white font-medium">Submit Anonymously</span>
                <p className="text-sm text-slate-400">Your identity will be hidden from authorities</p>
              </div>
            </div>
          </label>
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary flex-1"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Submit Report'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewIncident;
