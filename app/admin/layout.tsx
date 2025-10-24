"use client";
import { createContext, useState, ReactNode } from "react";

interface AppContextType {
  isAuth: boolean;
  name: string;
  username: string;
  login: (name: string, username: string) => void;
  logout: () => void;
}

export const AppContext = createContext<AppContextType>({
  isAuth: false,
  name: "",
  username: "",
  login: () => {},
  logout: () => {},
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isAuth, setIsAuth] = useState(true);
  const [name, setName] = useState("Paaadlan");
  const [username, setUsername] = useState("paadlan123");

  const login = (n: string, u: string) => {
    setName(n);
    setUsername(u);
    setIsAuth(true);
  };

  const logout = () => {
    setIsAuth(false);
  };

  return (
    <AppContext.Provider value={{ isAuth, name, username, login, logout }}>
      {children}
    </AppContext.Provider>
  );
};
