import React from "react";
import { Box } from "@mui/material";
import AppBar from "./components/AppBar";
import TaskManager from "./components/TaskManager";

export default function App() {
  return <Box minHeight="100vh"><AppBar /><TaskManager /></Box>;
}
