import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

import UsersProvider from "./context/UsersContext";
import FavoritesProvider from "./context/FavoritesContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <UsersProvider>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </UsersProvider>
  </BrowserRouter>
);