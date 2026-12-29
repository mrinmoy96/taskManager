import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

export default function LoadingIndicator() {
  return <Box sx={{ py: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
    <CircularProgress />
    <Typography color="text.secondary">Loading your tasks…</Typography>
  </Box>;
}
