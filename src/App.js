import React, { useState, useMemo } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Switch,
  Typography,
  Stack,
  Divider,
} from "@mui/material";

import NavDrawer from "./components/NavDrawer";
import ButtonDemo from "./components/ButtonDemo";
import GridDemo from "./components/GridDemo";
import FormDemo from "./components/FormDemo";

// 🔥 天気検索コンポーネントを追加
import WeatherSearch from "./components/WeatherSearch";

function App() {
  const [mode, setMode] = useState("light");

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        typography: { fontFamily: "Noto Sans JP" },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NavDrawer />

      <Container sx={{ mt: 4 }}>
        <Stack spacing={4}>
          {/* ライト / ダーク切替 */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography variant="h6">ライト / ダークモード</Typography>
            <Switch
              checked={mode === "dark"}
              onChange={() => setMode(mode === "light" ? "dark" : "light")}
            />
          </Stack>

          <Divider />

          {/* MUI デモ */}
          <ButtonDemo />
          <GridDemo />
          <FormDemo />

          <Divider />

          {/* 🔥 ReactQuery 天気検索アプリ */}
          <Typography variant="h5">天気検索</Typography>
          <WeatherSearch />
        </Stack>
      </Container>
    </ThemeProvider>
  );
}

export default App;
