import { useQuery } from "@tanstack/react-query";

const API_KEY = "12618b9afc5cb8b2683daf6fd8009645";  // ←本物を設定

const fetchWeather = async (city) => {
  if (!city) return null;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&lang=ja&units=metric`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("APIリクエストエラー");
  }
  return response.json();
};

export const useWeather = (city) => {
  return useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: !!city, // city が空の時は実行しない
  });
};
