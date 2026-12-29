import { useState } from "react";
import { createTask, updateTask, setTaskStatus, deleteTask } from "../services";
import { createTaskFormData, getErrorMessage } from "../utils";

export default function useTaskManager(refreshTasks) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const openCreate = () => { setEditingTask(null); setError(""); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setError(""); setModalOpen(true); };
  const closeModal = () => { if (!saving) setModalOpen(false); };

  const saveTask = async (values) => {
    setSaving(true); setError("");
    try {
      const data = createTaskFormData(values);
      if (editingTask) await updateTask(editingTask._id, data);
      else await createTask(data);
      setModalOpen(false);
      await refreshTasks();
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    } finally { setSaving(false); }
  };

  const markAsDone = async (task) => {
    try { await setTaskStatus(task._id, task.status === "completed" ? "pending" : "completed"); await refreshTasks(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  const removeTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try { await deleteTask(task._id); await refreshTasks(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  return { modalOpen, editingTask, saving, error, openCreate, openEdit, closeModal, saveTask, markAsDone, removeTask, clearError: () => setError("") };
}
