import { useContext, useState, useMemo } from "react";
import { UsersContext } from "../context/UsersContext";
import UserCard from "../components/UserCard";
import "./UsersPage.css";

function UsersPage() {

  const { users, search, setSearch } = useContext(UsersContext);
  const [maxAge, setMaxAge] = useState("");

  const filteredUsers = useMemo(() => {

    if (maxAge === "") {
      return users;
    }

    return users.filter(user => user.age <= maxAge);

  }, [users, maxAge]);

  return (
    <div>

      <div className="filters">
        <input
          className="filters__input"
          placeholder="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          className="filters__input"
          type="number"
          placeholder="max age"
          value={maxAge}
          onChange={(e) => setMaxAge(e.target.value)}
        />
      </div>

      <div className="users">
        {filteredUsers.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

    </div>
  );
}

export default UsersPage;