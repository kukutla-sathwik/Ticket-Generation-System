import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {jwtDecode} from "jwt-decode";

const AuthContext = createContext(null);

function decodeToken(token) {
  try {
    const d = jwtDecode(token);
    return {
      token,
      userId: d?.userId || null,
      role: d?.role || null,
      accountStatus: d?.accountStatus || null,
      email: d?.sub || null,
      isLoggedIn: true,
    };
  } catch {
    return {
      token: null,
      userId: null,
      role: null,
      accountStatus: null,
      email: null,
      isLoggedIn: false,
    };
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem("token");
    return token ? decodeToken(token) : decodeToken(null);
  });

 
  useEffect(() => {
    if (auth?.token) localStorage.setItem("token", auth.token);
    else localStorage.removeItem("token");
  }, [auth?.token]);

  const login = (token) => {
    setAuth(decodeToken(token));
  };

  const logout = () => {
    setAuth(decodeToken(null));
  };

  const value = useMemo(() => ({ ...auth, login, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
