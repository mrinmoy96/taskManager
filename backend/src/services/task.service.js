const Task = require("../models/task.model");
const HttpError = require("../utils/httpError");
const { saveAttachment, deleteAttachment, openAttachment } = require("./attachment.service");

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
  if (file) payload.attachment = await saveAttachment(file);
  try {
    return await Task.create(payload);
  } catch (error) {
    if (payload.attachment) await deleteAttachment(payload.attachment.filename);
    throw error;
  }
}

async function updateTask(id, data, file) {
  const task = await getTaskById(id);
  if (data.title !== undefined) task.title = data.title;
  if (data.description !== undefined) task.description = data.description;
  if (data.dueDate !== undefined) task.dueDate = data.dueDate || null;
  if (file) {
    const previousFilename = task.attachment && task.attachment.filename;
    task.attachment = await saveAttachment(file);
    try {
      await task.save();
    } catch (error) {
      await deleteAttachment(task.attachment.filename);
      throw error;
    }
    if (previousFilename) await deleteAttachment(previousFilename);
    return task;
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
  if (task.attachment && task.attachment.filename) await deleteAttachment(task.attachment.filename);
  await task.deleteOne();
  return { message: "Task deleted successfully." };
}

async function getAttachment(id) {
  const task = await getTaskById(id);
  if (!task.attachment || !task.attachment.filename) throw new HttpError(404, "This task has no attachment.");
  const attachment = await openAttachment(task.attachment.filename);
  return {
    ...attachment,
    originalName: task.attachment.originalName || "attachment.pdf",
    mimeType: task.attachment.mimeType || "application/pdf"
  };
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, updateTaskStatus, deleteTask, getAttachment };
