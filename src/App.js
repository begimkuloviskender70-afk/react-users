import { useContext } from "react";
import { FavoritesContext } from "./context/FavoritesContext";
import { Link, Routes, Route } from "react-router-dom";
import "./App.css";
import UsersPage from "./pages/UsersPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {

  const { favorites } = useContext(FavoritesContext);

  return (
<div className="header">
  <Link className="header__link" to="/">Users</Link>
  <Link className="header__link" to="/favorites">
    Favorites ({favorites.length})
  </Link>

      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>

    </div>
  );
}

export default App;
