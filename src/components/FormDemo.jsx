import React from "react";
import { useForm } from "react-hook-form";
import { TextField, Button, Paper, Grid, Typography } from "@mui/material";

export default function FormDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    alert(`送信成功\n${JSON.stringify(data, null, 2)}`);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        React Hook Form + MUI フォーム
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          {/* 名前 */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="名前"
              {...register("name", { required: "名前は必須です" })}
              error={Boolean(errors.name)}
              helperText={errors.name?.message}
            />
          </Grid>

          {/* メール */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="メール"
              {...register("email", {
                required: "メールは必須です",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "メール形式が正しくありません",
                },
              })}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
          </Grid>

          {/* メッセージ */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="メッセージ"
              multiline
              minRows={3}
              {...register("message")}
            />
          </Grid>

          {/* 送信 */}
          <Grid item xs={12}>
            <Button variant="contained" fullWidth type="submit">
              送信
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}
