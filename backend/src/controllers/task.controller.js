const taskService = require("../services/task.service");
const asyncHandler = require("../utils/asyncHandler");
const HttpError = require("../utils/httpError");

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await taskService.getAllTasks();
  res.json({ tasks });
});

const getTask = asyncHandler(async (req, res) => {
  res.json({ task: await taskService.getTaskById(req.params.id) });
});

const createTask = asyncHandler(async (req, res) => {
  if (!req.body.title || !req.body.title.trim()) throw new HttpError(400, "Task title is required.");
  const task = await taskService.createTask(req.body, req.file);
  res.status(201).json({ task });
});

const updateTask = asyncHandler(async (req, res) => {
  if (req.body.title !== undefined && !req.body.title.trim()) throw new HttpError(400, "Task title cannot be empty.");
  const task = await taskService.updateTask(req.params.id, req.body, req.file);
  res.json({ task });
});

const updateTaskStatus = asyncHandler(async (req, res) => {
  const task = await taskService.updateTaskStatus(req.params.id, req.body.status);
  res.json({ task });
});

const deleteTask = asyncHandler(async (req, res) => {
  res.json(await taskService.deleteTask(req.params.id));
});

const downloadAttachment = asyncHandler(async (req, res) => {
  const file = await taskService.getAttachment(req.params.id);
  res.type(file.mimeType);
  res.attachment(file.originalName);
  res.set("Content-Length", String(file.size));
  file.stream.on("error", (error) => {
    if (res.headersSent) res.destroy(error);
    else res.status(500).end();
  });
  file.stream.pipe(res);
});

module.exports = { getTasks, getTask, createTask, updateTask, updateTaskStatus, deleteTask, downloadAttachment };
