const fs = require("fs/promises");
const path = require("path");
const Task = require("../models/task.model");
const HttpError = require("../utils/httpError");

const uploadDir = path.resolve(__dirname, "../../uploads");

async function getAllTasks() {
  return Task.find().sort({ createdAt: -1 });
}

async function getTaskById(id) {
  const task = await Task.findById(id);
  if (!task) throw new HttpError(404, "Task not found.");
  return task;
}

async function createTask(data, file) {
  const payload = { title: data.title, description: data.description, dueDate: data.dueDate || null };
  if (file) payload.attachment = attachmentData(file);
  return Task.create(payload);
}

async function updateTask(id, data, file) {
  const task = await getTaskById(id);
  if (data.title !== undefined) task.title = data.title;
  if (data.description !== undefined) task.description = data.description;
  if (data.dueDate !== undefined) task.dueDate = data.dueDate || null;
  if (file) {
    await removeAttachment(task);
    task.attachment = attachmentData(file);
  }
  await task.save();
  return task;
}

async function updateTaskStatus(id, status) {
  if (!["pending", "completed"].includes(status)) throw new HttpError(400, "Status must be pending or completed.");
  const task = await getTaskById(id);
  task.status = status;
  await task.save();
  return task;
}

async function deleteTask(id) {
  const task = await getTaskById(id);
  await removeAttachment(task);
  await task.deleteOne();
  return { message: "Task deleted successfully." };
}

async function getAttachment(id) {
  const task = await getTaskById(id);
  if (!task.attachment || !task.attachment.filename) throw new HttpError(404, "This task has no attachment.");
  const filePath = path.join(uploadDir, task.attachment.filename);
  try { await fs.access(filePath); } catch { throw new HttpError(404, "Attachment file not found."); }
  return { filePath, originalName: task.attachment.originalName || "attachment.pdf" };
}

function attachmentData(file) {
  return { filename: file.filename, originalName: file.originalname, mimeType: file.mimetype, size: file.size };
}

async function removeAttachment(task) {
  if (task.attachment && task.attachment.filename) {
    try { await fs.unlink(path.join(uploadDir, task.attachment.filename)); } catch (err) {
      if (err.code !== "ENOENT") throw err;
    }
  }
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, updateTaskStatus, deleteTask, getAttachment };
