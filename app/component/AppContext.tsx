"use client";
import { createContext, useState, ReactNode } from "react";

interface AppContextType {
  theme: string;
  toggleTheme: () => void;
  isAuth: boolean;
  username: string;
  name: string;
  login: (username: string, name: string) => void;
  logout: () => void;
}

export const AppContext = createContext<AppContextType>({
  theme: "light",
  toggleTheme: () => {},
  isAuth: false,
  username: "",
  name: "",
  login: () => {},
  logout: () => {},
});

export default function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<string>("light");
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [name, setName] = useState<string>("");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const login = (username: string, name: string) => {
    setIsAuth(true);
    setUsername(username);
    setName(name);
  };

  const logout = () => {
    setIsAuth(false);
    setUsername("");
    setName("");
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        isAuth,
        username,
        name,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
