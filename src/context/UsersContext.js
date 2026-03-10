import { createContext, useState, useEffect } from "react";

export const UsersContext = createContext();

function UsersProvider({ children }) {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    fetch(`https://dummyjson.com/users/search?q=${search}`)
      .then(res => res.json())
      .then(data => setUsers(data.users));
  }, [search]);

  return (
    <UsersContext.Provider value={{ users, search, setSearch }}>
      {children}
    </UsersContext.Provider>
  );
}

export default UsersProvider;