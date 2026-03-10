import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import "./UserCard.css";

function UserCard({ user }) {

  const { favorites, add, remove } = useContext(FavoritesContext);
  const isFavorite = favorites.find(f => f.id === user.id);

  return (
    <div className="user-card">

      <img className="user-card__image" src={user.image} />

      <div className="user-card__name">
        {user.firstName} {user.lastName}
      </div>

      <div>{user.age}</div>

      <div className="user-card__email">
        {user.email}
      </div>

      {isFavorite ? (
        <button
          className="user-card__button"
          onClick={() => remove(user.id)}
        >
          Удалить
        </button>
      ) : (
        <button
          className="user-card__button"
          onClick={() => add(user)}
        >
          Добавить
        </button>
      )}

    </div>
  );
}

export default UserCard;