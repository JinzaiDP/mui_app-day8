import React from "react";
import { Button, Stack, Typography } from "@mui/material";

export default function ButtonDemo() {
  return (
    <div>
      <Typography variant="h5" sx={{ mb: 2 }}>
        ボタンコンポーネントの利用
      </Typography>

      <Stack spacing={2} direction="row">
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
      </Stack>
    </div>
  );
}
