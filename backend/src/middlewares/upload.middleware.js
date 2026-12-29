const multer = require("multer");
const path = require("path");
const HttpError = require("../utils/httpError");

function fileFilter(req, file, cb) {
  if (file.mimetype !== "application/pdf" || path.extname(file.originalname).toLowerCase() !== ".pdf") {
    return cb(new HttpError(400, "Only PDF files are allowed."));
  }
  cb(null, true);
}

const maxMb = Number(process.env.MAX_FILE_SIZE_MB || 10);
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: maxMb * 1024 * 1024 }
});

module.exports = upload;
