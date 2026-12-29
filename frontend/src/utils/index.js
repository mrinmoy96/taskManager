export function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" }).format(new Date(value));
}

export function getErrorMessage(error) {
  return error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";
}

export function createTaskFormData(values) {
  const data = new FormData();
  data.append("title", values.title.trim());
  data.append("description", values.description || "");
  data.append("dueDate", values.dueDate || "");
  if (values.file) data.append("file", values.file);
  return data;
}
