import React, { createContext, useState } from "react";

// 1️⃣ Create and export the context
export const UserContext = createContext();

// 2️⃣ Create and export the provider
export const UserProvider = ({ children }) => {
  // Hold user data
  const [user, setUser] = useState(null);

  // Update user data
  const updateUser = (userData) => {
    setUser(userData);
  };

  // Clear user data (for logout)
  const clearUser = () => {
    setUser(null);
  };

  // Provide state and functions to children
  return (
    <UserContext.Provider value={{ user, updateUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
};
