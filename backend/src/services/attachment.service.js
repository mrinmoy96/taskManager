const mongoose = require("mongoose");
const { Readable } = require("stream");
const HttpError = require("../utils/httpError");

const bucketName = "taskAttachments";

function getBucket() {
  const database = mongoose.connection.db;
  if (!database) throw new Error("MongoDB is not connected");
  return new mongoose.mongo.GridFSBucket(database, { bucketName });
}

function saveAttachment(file) {
  return new Promise((resolve, reject) => {
    const uploadStream = getBucket().openUploadStream(file.originalname, {
      metadata: { originalName: file.originalname, mimeType: file.mimetype }
    });

    uploadStream.once("error", reject);
    uploadStream.once("finish", () => resolve({
      filename: uploadStream.id.toString(),
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size
    }));

    Readable.from(file.buffer).pipe(uploadStream);
  });
}

async function deleteAttachment(filename) {
  if (!mongoose.mongo.ObjectId.isValid(filename)) return;
  await getBucket().delete(new mongoose.mongo.ObjectId(filename));
}

async function openAttachment(filename) {
  if (!mongoose.mongo.ObjectId.isValid(filename)) throw new HttpError(404, "Attachment file not found.");

  const bucket = getBucket();
  const id = new mongoose.mongo.ObjectId(filename);
  const [file] = await bucket.find({ _id: id }).limit(1).toArray();
  if (!file) throw new HttpError(404, "Attachment file not found.");

  return { stream: bucket.openDownloadStream(id), size: file.length };
}

module.exports = { saveAttachment, deleteAttachment, openAttachment };