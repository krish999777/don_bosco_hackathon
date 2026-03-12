import Request from '../models/Request.js';
import User from '../models/User.js';

// @desc    Get all requests for logged in user
// @route   GET /api/users/requests
// @access  Private/User
export const getUserRequests = async (req, res) => {
  try {
    const requests = await Request.find({ userId: req.user._id })
      .populate('employerId', 'name companyName email')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update request status (Approve/Reject)
// @route   PUT /api/users/requests/:id
// @access  Private/User
export const updateRequestStatus = async (req, res) => {
  try {
    const { status, approvedDocuments } = req.body;
    
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this request' });
    }

    // If approving, make sure user actually has these documents
    if (status === 'APPROVED') {
      const user = await User.findById(req.user._id);
      
      // Update the requestedDocuments array to mark which ones were approved
      request.requestedDocuments.forEach(doc => {
        if (approvedDocuments && approvedDocuments.includes(doc.documentType)) {
          doc.isApproved = true;
        } else {
          doc.isApproved = false;
        }
      });
    }

    request.status = status;
    const updatedRequest = await request.save();

    res.json(updatedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
