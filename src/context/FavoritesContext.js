import { createContext, useState } from "react";

export const FavoritesContext = createContext();

function FavoritesProvider({ children }) {

  const [favorites, setFavorites] = useState([]);

  function add(user) {
    if (!favorites.find(f => f.id === user.id)) {
      setFavorites([...favorites, user]);
    }
  }

  function remove(id) {
    setFavorites(favorites.filter(f => f.id !== id));
  }

  return (
    <FavoritesContext.Provider value={{ favorites, add, remove }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;