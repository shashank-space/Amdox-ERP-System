import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { ThemeProvider, CssBaseline } from "@mui/material";

import "@fontsource/inter";
import "./styles/global.css";

import App from "./App";
import theme from "./theme/theme";
import { store } from "./store/store";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <BrowserRouter>
          <App />
        </BrowserRouter>

      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
