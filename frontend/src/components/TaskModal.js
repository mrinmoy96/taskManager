import React, { useEffect, useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Stack, Alert
} from "@mui/material";
import FileUpload from "./FileUpload";

export default function TaskModal({ open, onClose, onSave, task, saving, error, clearError }) {
  const [values, setValues] = useState({ title: "", description: "", dueDate: "", file: null });
  const [validation, setValidation] = useState("");

  useEffect(() => {
    if (open) {
      setValues({
        title: task?.title || "",
        description: task?.description || "",
        dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : "",
        file: null
      });
      setValidation("");
    }
  }, [open, task]);

  const change = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    if (!values.title.trim()) { setValidation("Please enter a task title."); return; }
    try { await onSave(values); } catch (_) { /* Error is displayed by the parent hook. */ }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={submit}>
        <DialogTitle fontWeight={800}>{task ? "Edit task" : "Create a task"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            {(error || validation) && <Alert severity="error" onClose={() => { setValidation(""); clearError(); }}>{validation || error}</Alert>}
            <TextField label="Task title" value={values.title} onChange={change("title")} required fullWidth inputProps={{ maxLength: 120 }} />
            <TextField label="Description" value={values.description} onChange={change("description")} multiline minRows={3} fullWidth />
            <TextField label="Due date" type="date" value={values.dueDate} onChange={change("dueDate")} InputLabelProps={{ shrink: true }} fullWidth />
            <FileUpload file={values.file} onChange={(file) => setValues((v) => ({ ...v, file }))} existingName={task?.attachment?.originalName} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} disabled={saving} color="inherit">Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>{saving ? "Saving…" : task ? "Save changes" : "Create task"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
