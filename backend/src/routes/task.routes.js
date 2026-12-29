const express = require("express");
const upload = require("../middlewares/upload.middleware");
const controller = require("../controllers/task.controller");

const router = express.Router();

router.get("/", controller.getTasks);
router.get("/:id/file", controller.downloadAttachment);
router.get("/:id", controller.getTask);
router.post("/", upload.single("file"), controller.createTask);
router.put("/:id", upload.single("file"), controller.updateTask);
router.patch("/:id/status", controller.updateTaskStatus);
router.delete("/:id", controller.deleteTask);

module.exports = router;
