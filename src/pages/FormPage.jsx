import React from "react";
import { useForm } from "react-hook-form";
import { TextField, Button, Grid, Paper, Typography } from "@mui/material";

export default function FormPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("フォーム送信:", data);
    alert(`送信成功！\n${JSON.stringify(data, null, 2)}`);
  };

  return (
    <Grid
      container
      justifyContent="center"
      sx={{ mt: 5 }}
    >
      <Grid item xs={11} sm={8} md={6} lg={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            フォーム入力（MUI + React Hook Form）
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
                  label="メールアドレス"
                  {...register("email", {
                    required: "メールは必須です",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "正しいメール形式ではありません",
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
                  {...register("message", {
                    required: "メッセージは必須です",
                    minLength: {
                      value: 5,
                      message: "5文字以上入力してください",
                    },
                  })}
                  error={Boolean(errors.message)}
                  helperText={errors.message?.message}
                />
              </Grid>

              {/* 送信ボタン */}
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                >
                  送信
                </Button>
              </Grid>

            </Grid>
          </form>
        </Paper>
      </Grid>
    </Grid>
  );
}
