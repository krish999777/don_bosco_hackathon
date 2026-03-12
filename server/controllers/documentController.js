import User from '../models/User.js';

// @desc    Get user documents
// @route   GET /api/documents
// @access  Private/User
export const getMyDocuments = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      res.json(user.documents);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Upload a document
// @route   POST /api/documents
// @access  Private/User
export const uploadDocument = async (req, res, next) => {
  console.log('[DOCS] uploadDocument controller reached');
  console.log('[DOCS] Body:', req.body);
  console.log('[DOCS] File:', req.file);
  try {
    const { title, type } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    const fileUrl = `/uploads/${req.file.filename}`;

    const user = await User.findById(req.user._id);

    if (user) {
      const newDocument = {
        title,
        type,
        fileUrl,
        verifiedStatus: false, // Default is false, could be verified by an admin later
      };

      user.documents.push(newDocument);
      await user.save();

      res.status(201).json(user.documents[user.documents.length - 1]);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a document
// @route   DELETE /api/documents/:id
// @access  Private/User
export const deleteDocument = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.documents = user.documents.filter(
        (doc) => doc._id.toString() !== req.params.id
      );
      
      await user.save();
      res.json({ message: 'Document removed' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};
