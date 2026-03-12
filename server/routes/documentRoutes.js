import express from 'express';
import { getMyDocuments, uploadDocument, deleteDocument } from '../controllers/documentController.js';
import { protect, regularUserOnly } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, regularUserOnly, getMyDocuments)
  .post(protect, regularUserOnly, upload.single('document'), uploadDocument);

router.route('/:id')
  .delete(protect, regularUserOnly, deleteDocument);

export default router;
