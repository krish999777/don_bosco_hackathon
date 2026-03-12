import express from 'express';
import { getUserRequests, updateRequestStatus } from '../controllers/userRequestController.js';
import { protect, regularUserOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, regularUserOnly, getUserRequests);
router.put('/:id', protect, regularUserOnly, updateRequestStatus);

export default router;
