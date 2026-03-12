import express from 'express';
import { 
  searchUsers, 
  createRequest, 
  getEmployerRequests, 
  viewApprovedDocuments 
} from '../controllers/employerController.js';
import { protect, employerOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/search', protect, employerOnly, searchUsers);
router.route('/requests')
  .post(protect, employerOnly, createRequest)
  .get(protect, employerOnly, getEmployerRequests);

router.get('/documents/:requestId', protect, employerOnly, viewApprovedDocuments);

export default router;
