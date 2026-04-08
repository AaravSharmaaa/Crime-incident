const Incident = require('../models/Incident');
const Notification = require('../models/Notification');

// @desc    Create new incident
// @route   POST /api/incidents
// @access  Private (Student)
exports.createIncident = async (req, res) => {
    try {
        const { title, description, category, location, date, severity, isAnonymous } = req.body;

        // Handle file uploads
        let evidence = [];
        if (req.files && req.files.length > 0) {
            evidence = req.files.map(file => ({
                filename: file.filename,
                originalName: file.originalname,
                path: file.path,
                mimetype: file.mimetype
            }));
        }

        const incident = await Incident.create({
            title,
            description,
            category,
            location,
            date: date || Date.now(),
            severity: severity || 'medium',
            evidence,
            reporter: req.user.id,
            isAnonymous: isAnonymous === 'true' || isAnonymous === true
        });

        await incident.populate('reporter', 'name email');

        res.status(201).json({
            success: true,
            incident
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all incidents
// @route   GET /api/incidents
// @access  Private
exports.getIncidents = async (req, res) => {
    try {
        let query = {};
        const { status, category, severity, startDate, endDate, search } = req.query;

        // Role-based filtering
        if (req.user.role === 'student') {
            query.reporter = req.user.id;
        }
        // Authority and Admin can see all incidents

        // Apply filters
        if (status) query.status = status;
        if (category) query.category = category;
        if (severity) query.severity = severity;

        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { location: { $regex: search, $options: 'i' } }
            ];
        }

        const incidents = await Incident.find(query)
            .populate('reporter', 'name email department')
            .populate('assignedTo', 'name email department')
            .sort({ createdAt: -1 });

        // Hide reporter info for anonymous incidents (except for admin)
        const processedIncidents = incidents.map(incident => {
            const inc = incident.toObject();
            if (inc.isAnonymous && req.user.role !== 'admin' && String(inc.reporter._id) !== String(req.user.id)) {
                inc.reporter = { name: 'Anonymous', email: 'hidden' };
            }
            return inc;
        });

        res.status(200).json({
            success: true,
            count: processedIncidents.length,
            incidents: processedIncidents
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single incident
// @route   GET /api/incidents/:id
// @access  Private
exports.getIncident = async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id)
            .populate('reporter', 'name email department')
            .populate('assignedTo', 'name email department')
            .populate('remarks.addedBy', 'name email role');

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: 'Incident not found'
            });
        }

        // Check access
        if (req.user.role === 'student' && String(incident.reporter._id) !== String(req.user.id)) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this incident'
            });
        }



        const inc = incident.toObject();
        if (inc.isAnonymous && req.user.role !== 'admin' && String(inc.reporter._id) !== String(req.user.id)) {
            inc.reporter = { name: 'Anonymous', email: 'hidden' };
        }

        res.status(200).json({
            success: true,
            incident: inc
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update incident status
// @route   PUT /api/incidents/:id/status
// @access  Private (Authority, Admin)
exports.updateStatus = async (req, res) => {
    try {
        const { status, remark } = req.body;

        let incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: 'Incident not found'
            });
        }



        incident.status = status;

        if (remark) {
            incident.remarks.push({
                text: remark,
                addedBy: req.user.id
            });
        }

        await incident.save();
        await incident.populate('reporter', 'name email');
        await incident.populate('assignedTo', 'name email');
        await incident.populate('remarks.addedBy', 'name email role');

        // Create notification for reporter
        await Notification.create({
            user: incident.reporter._id,
            title: 'Incident Status Updated',
            message: `Your incident "${incident.title}" status has been updated to ${status}`,
            type: 'status_update',
            incident: incident._id
        });

        res.status(200).json({
            success: true,
            incident
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Assign incident to authority
// @route   PUT /api/incidents/:id/assign
// @access  Private (Admin)
exports.assignIncident = async (req, res) => {
    try {
        const { authorityId } = req.body;

        let incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: 'Incident not found'
            });
        }

        incident.assignedTo = authorityId;
        if (incident.status === 'pending') {
            incident.status = 'in-review';
        }

        await incident.save();
        await incident.populate('reporter', 'name email');
        await incident.populate('assignedTo', 'name email');

        // Create notification for assigned authority
        await Notification.create({
            user: authorityId,
            title: 'New Incident Assigned',
            message: `A new incident "${incident.title}" has been assigned to you`,
            type: 'assignment',
            incident: incident._id
        });

        // Notify reporter
        await Notification.create({
            user: incident.reporter._id,
            title: 'Incident Under Review',
            message: `Your incident "${incident.title}" has been assigned to an authority for review`,
            type: 'status_update',
            incident: incident._id
        });

        res.status(200).json({
            success: true,
            incident
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Add remark to incident
// @route   POST /api/incidents/:id/remarks
// @access  Private (Authority, Admin)
exports.addRemark = async (req, res) => {
    try {
        const { text } = req.body;

        let incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: 'Incident not found'
            });
        }

        incident.remarks.push({
            text,
            addedBy: req.user.id
        });

        await incident.save();
        await incident.populate('remarks.addedBy', 'name email role');

        // Notify reporter
        await Notification.create({
            user: incident.reporter,
            title: 'New Remark Added',
            message: `A new remark has been added to your incident "${incident.title}"`,
            type: 'remark',
            incident: incident._id
        });

        res.status(200).json({
            success: true,
            remarks: incident.remarks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete incident
// @route   DELETE /api/incidents/:id
// @access  Private (Admin)
exports.deleteIncident = async (req, res) => {
    try {
        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: 'Incident not found'
            });
        }

        await incident.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Incident deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get incident statistics
// @route   GET /api/incidents/stats
// @access  Private (Admin)
exports.getStats = async (req, res) => {
    try {
        const totalIncidents = await Incident.countDocuments();
        const pendingIncidents = await Incident.countDocuments({ status: 'pending' });
        const inReviewIncidents = await Incident.countDocuments({ status: 'in-review' });
        const resolvedIncidents = await Incident.countDocuments({ status: 'resolved' });
        const rejectedIncidents = await Incident.countDocuments({ status: 'rejected' });

        // Incidents by category
        const byCategory = await Incident.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        // Incidents by severity
        const bySeverity = await Incident.aggregate([
            { $group: { _id: '$severity', count: { $sum: 1 } } }
        ]);

        // Monthly incidents for current year
        const currentYear = new Date().getFullYear();
        const monthlyIncidents = await Incident.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: new Date(`${currentYear}-01-01`),
                        $lte: new Date(`${currentYear}-12-31`)
                    }
                }
            },
            {
                $group: {
                    _id: { $month: '$createdAt' },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Top locations (hotspots)
        const hotspots = await Incident.aggregate([
            { $group: { _id: '$location', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        res.status(200).json({
            success: true,
            stats: {
                total: totalIncidents,
                pending: pendingIncidents,
                inReview: inReviewIncidents,
                resolved: resolvedIncidents,
                rejected: rejectedIncidents,
                byCategory,
                bySeverity,
                monthlyIncidents,
                hotspots
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
