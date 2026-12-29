import React from "react";
import { AppBar as MuiAppBar, Toolbar, Typography, Box, Chip } from "@mui/material";
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded";

export default function AppBar() {
  return (
    <MuiAppBar position="static" elevation={0} color="inherit" sx={{ borderBottom: "1px solid #e7eaf1" }}>
      <Toolbar sx={{ maxWidth: 1200, width: "100%", mx: "auto", py: 1 }}>
        <AssignmentTurnedInRoundedIcon color="primary" sx={{ mr: 1.5, fontSize: 30 }} />
        <Typography variant="h6" fontWeight={800} color="text.primary">Task Manager</Typography>
        <Box sx={{ flexGrow: 1 }} />
        <Chip label="Personal workspace" size="small" variant="outlined" />
      </Toolbar>
    </MuiAppBar>
  );
}
