const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const HttpError = require("../utils/httpError");

const uploadDir = path.resolve(__dirname, "../../uploads");
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${path.extname(file.originalname).toLowerCase()}`)
});

function fileFilter(req, file, cb) {
  if (file.mimetype !== "application/pdf" || path.extname(file.originalname).toLowerCase() !== ".pdf") {
    return cb(new HttpError(400, "Only PDF files are allowed."));
  }
  cb(null, true);
}

const maxMb = Number(process.env.MAX_FILE_SIZE_MB || 10);
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxMb * 1024 * 1024 }
});

module.exports = upload;
