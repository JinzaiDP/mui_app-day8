import React from "react";
import { Grid, Paper, Typography } from "@mui/material";

export default function GridDemo() {
  const boxStyle = {
    padding: 2,
    textAlign: "center",
  };

  return (
    <div>
      <Typography variant="h5" sx={{ mb: 2 }}>
        グリッドレイアウト
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={boxStyle}>Item 1</Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={boxStyle}>Item 2</Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={boxStyle}>Item 3</Paper>
        </Grid>
      </Grid>
    </div>
  );
}
