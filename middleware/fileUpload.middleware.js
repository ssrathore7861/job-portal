import multer from 'multer';
import path from 'path';

// Set up storage engine for Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads/resumes');  // The folder where resumes will be saved
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);  // Store with timestamp to avoid filename conflicts
  }
});

// File filter (validate file type and size)
const fileFilter = (req, file, cb) => {
  const fileTypes = /pdf|docx|txt/;  // Allowed file extensions
  const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = fileTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only PDF, DOCX, or TXT files are allowed!'), false);
  }
};

// Set up file upload limit (5MB in this case)
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },  // 5MB file size limit
});

export { upload };
