import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";

export default function FileUpload({ file, onChange, existingName }) {
  return (
    <Stack spacing={1}>
      <Button component="label" variant="outlined" startIcon={<AttachFileRoundedIcon />} sx={{ alignSelf: "flex-start" }}>
        {file ? "Change PDF" : existingName ? "Replace PDF" : "Attach PDF"}
        <input hidden type="file" accept="application/pdf,.pdf" onChange={(e) => onChange(e.target.files?.[0] || null)} />
      </Button>
      <Typography variant="caption" color="text.secondary">
        {file?.name || (existingName ? `Current file: ${existingName}` : "PDF only, up to 10 MB.")}
      </Typography>
    </Stack>
  );
}
