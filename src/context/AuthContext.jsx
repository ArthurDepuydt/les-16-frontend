import React, { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [auth, SetAuth] = useState({ isAuth: false, user: "" });
  const navigate = useNavigate();

  function loginFunction(e, mail) {
    e.preventDefault();
    SetAuth({ isAuth: true, user: mail });
    console.log("Gebruiker is ingelogd!");
    navigate("/profile");
  }

  function logoutFunction(e) {
    SetAuth({ isAuth: false, user: null });
    console.log(auth.isAuth);
    console.log("Gebruiker is uitgelogd!");
    navigate("/");
  }

  const data = {
    isAuth: auth.isAuth,
    user: auth.user,
    login: loginFunction,
    logout: logoutFunction,
  };

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
}
