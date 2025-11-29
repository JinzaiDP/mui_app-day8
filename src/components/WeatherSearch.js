import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { useWeather } from "../api/useWeather";
import WeatherCard from "./WeatherCard";

const WeatherSearch = () => {
  const [city, setCity] = useState("");
  const [queryCity, setQueryCity] = useState("");

  const { data, isLoading, isError } = useWeather(queryCity);

  const handleClick = () => {
    setQueryCity(city);
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2}>
        <TextField
          label="都市名を入力"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Button variant="contained" onClick={handleClick}>
          検索
        </Button>
      </Stack>

      <WeatherCard data={data} isLoading={isLoading} isError={isError} />
    </Stack>
  );
};

export default WeatherSearch;
