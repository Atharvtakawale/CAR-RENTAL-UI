// src/context/AdminContext.jsx

import { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchData, setSearchData] = useState({});
  const [passLocations, setPassLocations] = useState([]);

  return (
    <AdminContext.Provider value={{ isAdmin, setIsAdmin, searchData, setSearchData, passLocations, setPassLocations }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);