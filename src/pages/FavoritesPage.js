import { useContext } from "react";
import  FavoritesContext from "../context/FavoritesContext";
import UserCard from "../components/UserCard";

function FavoritesPage() {

  const { favorites } = useContext(FavoritesContext);

  return (
    <div>

      {favorites.length === 0 && <p>Нет избранных пользователей</p>}

      {favorites.map(user => (
        <UserCard key={user.id} user={user} />
      ))}

    </div>
  );
}

export default FavoritesPage;