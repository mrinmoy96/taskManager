import React from "react";
import {
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Typography, Chip, IconButton, Tooltip, Checkbox, Stack, Box
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { formatDate } from "../utils";

export default function TaskTable({ tasks, onMarkAsDone, onDelete, onEdit, onDownload }) {
  if (!tasks.length) return (
    <Paper variant="outlined" sx={{ p: 6, textAlign: "center", borderStyle: "dashed" }}>
      <Typography variant="h6" fontWeight={700}>No tasks yet</Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>Create your first task to get started.</Typography>
    </Paper>
  );

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table>
        <TableHead sx={{ bgcolor: "#f8f9fc" }}>
          <TableRow>
            <TableCell>Task</TableCell><TableCell>Due date</TableCell><TableCell>Status</TableCell>
            <TableCell>Attachment</TableCell><TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task._id} hover>
              <TableCell sx={{ minWidth: 220 }}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Checkbox checked={task.status === "completed"} onChange={() => onMarkAsDone(task)} size="small" sx={{ p: 0 }} inputProps={{ "aria-label": `Mark ${task.title} as done` }} />
                  <Box>
                    <Typography fontWeight={650} sx={{ textDecoration: task.status === "completed" ? "line-through" : "none", color: task.status === "completed" ? "text.secondary" : "text.primary" }}>{task.title}</Typography>
                    {task.description && <Typography variant="body2" color="text.secondary" sx={{ mt: .4, maxWidth: 340 }}>{task.description}</Typography>}
                  </Box>
                </Stack>
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{formatDate(task.dueDate)}</TableCell>
              <TableCell><Chip size="small" label={task.status === "completed" ? "Completed" : "Pending"} color={task.status === "completed" ? "success" : "warning"} variant="outlined" /></TableCell>
              <TableCell>
                {task.attachment?.filename ? <Tooltip title="Download PDF"><IconButton size="small" onClick={() => onDownload(task)} aria-label="Download attachment"><DownloadOutlinedIcon /></IconButton></Tooltip> : <Typography variant="body2" color="text.disabled">—</Typography>}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                <Tooltip title="Edit"><IconButton size="small" onClick={() => onEdit(task)} aria-label="Edit task"><EditOutlinedIcon fontSize="small" /></IconButton></Tooltip>
                <Tooltip title="Delete"><IconButton size="small" color="error" onClick={() => onDelete(task)} aria-label="Delete task"><DeleteOutlineIcon fontSize="small" /></IconButton></Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
