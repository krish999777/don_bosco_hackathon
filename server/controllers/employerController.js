import User from '../models/User.js';
import Request from '../models/Request.js';

// @desc    Search for users
// @route   GET /api/employers/search
// @access  Private/Employer
export const searchUsers = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
          role: 'USER', // Only search for users, not other employers
        }
      : { role: 'USER' };

    const users = await User.find({ ...keyword }).select('-password -documents'); // Don't return private docs in search

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send a document request to a user
// @route   POST /api/employers/requests
// @access  Private/Employer
export const createRequest = async (req, res) => {
  try {
    const { userId, requestedDocuments, message } = req.body;

    // Verify user exists
    const user = await User.findById(userId);
    if (!user || user.role !== 'USER') {
      return res.status(404).json({ message: 'User not found' });
    }

    // Create request
    const request = new Request({
      employerId: req.user._id,
      userId,
      requestedDocuments,
      message,
    });

    const savedRequest = await request.save();
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all requests made by employer
// @route   GET /api/employers/requests
// @access  Private/Employer
export const getEmployerRequests = async (req, res) => {
  try {
    const requests = await Request.find({ employerId: req.user._id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    View approved documents for a specific request
// @route   GET /api/employers/documents/:requestId
// @access  Private/Employer
export const viewApprovedDocuments = async (req, res) => {
  try {
    const request = await Request.findById(req.params.requestId).populate('userId', 'documents');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.employerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this request' });
    }

    if (request.status !== 'APPROVED') {
      return res.status(403).json({ message: 'Request is not approved yet' });
    }

    // Filter documents to only include requested/approved ones
    const approvedDocTypes = request.requestedDocuments
      .filter(doc => doc.isApproved)
      .map(doc => doc.documentType.toLowerCase());

    const sharedDocuments = request.userId.documents.filter(doc => 
      approvedDocTypes.includes(doc.type.toLowerCase())
    );

    res.json(sharedDocuments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
