import multer from 'multer';
import path from 'path';

// Set up the storage engine for Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/resumes'); // Directory where resumes will be saved
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext); // Unique filename
  },
});

// Filter to allow only PDF and Word documents
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /pdf|docx|doc/;
  const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedFileTypes.test(file.mimetype);
  
  if (extname && mimetype) {
    return cb(null, true);
  } else {
    return cb(new Error('Only PDF, DOC, and DOCX files are allowed.'));
  }
};

// Initialize multer with storage options and file filter
const upload = multer({ storage, fileFilter });

export default upload;
