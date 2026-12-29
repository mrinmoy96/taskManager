import React, { useState } from "react";
import { Alert, Box, Button, Container, Stack, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import TaskTable from "./TaskTable";
import TaskModal from "./TaskModal";
import LoadingIndicator from "./LoadingIndicator";
import useTask from "../hooks/useTask";
import useTaskManager from "../hooks/useTaskManager";
import { downloadTaskFile } from "../services";
import { getErrorMessage } from "../utils";

export default function TaskManager() {
  const { tasks, loading, error: fetchError, refreshTasks } = useTask();
  const manager = useTaskManager(refreshTasks);
  const [downloadError, setDownloadError] = useState("");

  const download = async (task) => {
    try { setDownloadError(""); await downloadTaskFile(task._id, task.attachment?.originalName); }
    catch (err) { setDownloadError(getErrorMessage(err)); }
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "stretch", sm: "center" }} spacing={2} sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} letterSpacing="-0.04em">My tasks</Typography>
          <Typography color="text.secondary" sx={{ mt: .5 }}>Keep track of what needs to get done.</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<RefreshRoundedIcon />} onClick={refreshTasks}>Refresh</Button>
          <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={manager.openCreate}>Add task</Button>
        </Stack>
      </Stack>

      {(fetchError || manager.error || downloadError) && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setDownloadError("")}>{fetchError || manager.error || downloadError}</Alert>}
      {loading ? <LoadingIndicator /> : <TaskTable tasks={tasks} onMarkAsDone={manager.markAsDone} onDelete={manager.removeTask} onEdit={manager.openEdit} onDownload={download} />}

      <TaskModal open={manager.modalOpen} onClose={manager.closeModal} onSave={manager.saveTask}
        task={manager.editingTask} saving={manager.saving} error={manager.error} clearError={manager.clearError} />
    </Container>
  );
}
