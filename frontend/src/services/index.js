import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8082/api",
  timeout: 20000
});

export async function fetchTasks() {
  const { data } = await api.get("/tasks");
  return data.tasks;
}

export async function createTask(formData) {
  const { data } = await api.post("/tasks", formData);
  return data.task;
}

export async function updateTask(id, formData) {
  const { data } = await api.put(`/tasks/${id}`, formData);
  return data.task;
}

export async function setTaskStatus(id, status) {
  const { data } = await api.patch(`/tasks/${id}/status`, { status });
  return data.task;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}

export async function downloadTaskFile(id, filename = "attachment.pdf") {
  const response = await api.get(`/tasks/${id}/file`, { responseType: "blob" });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}
