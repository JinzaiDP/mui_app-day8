import React from "react";
import { Card, CardContent, Typography, CircularProgress } from "@mui/material";

const WeatherCard = ({ data, isLoading, isError }) => {
  if (isLoading) return <CircularProgress />;
  if (isError) return <Typography color="error">取得に失敗しました</Typography>;
  if (!data) return null;

  return (
    <Card sx={{ maxWidth: 400 }}>
      <CardContent>
        <Typography variant="h6">{data.name} の天気</Typography>
        <Typography>気温: {data.main.temp}℃</Typography>
        <Typography>天候: {data.weather[0].description}</Typography>
        <Typography>湿度: {data.main.humidity}%</Typography>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
