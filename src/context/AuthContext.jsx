import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import axios from "axios";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [auth, setAuth] = useState({
    isAuth: false,
    user: null,
    status: "pending",
  });

  const navigate = useNavigate();

  useEffect(() => {
    async function checkAuth() {
      console.log("check gebruiker");
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("geen gebruiker");
        setAuth({ isAuth: false, user: null, status: "done" });
      } else {
        const decodedToken = jwtDecode(token);
        await getUser(decodedToken.sub, token);
        console.log("wel gebruiker");
      }
    }
    checkAuth();
  }, []);

  async function loginFunction(e, mail, token) {
    e.preventDefault();
    localStorage.setItem("token", token);

    const decoded = jwtDecode(token);
    console.log(decoded);

    await getUser(decoded.sub, token);
    navigate("/profile");
  }

  async function getUser(id, token) {
    try {
      const actualUser = await axios.get(
        `http://localhost:3000/600/users/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setAuth({
        isAuth: true,
        user: {
          username: actualUser.data.username,
          email: actualUser.data.email,
          id: actualUser.data.id,
        },
        status: "done",
      });
    } catch (error) {
      console.error(error);
    }
  }

  function logoutFunction(e) {
    setAuth({ isAuth: false, user: null, status: "done" });

    localStorage.removeItem("token");

    console.log("Gebruiker is uitgelogd!");
    navigate("/");
  }

  const data = {
    isAuth: auth.isAuth,
    user: auth.user,
    login: loginFunction,
    logout: logoutFunction,
  };

  return (
    <AuthContext.Provider value={data}>
      {auth.status === "pending" ? <p>Loading...</p> : children}
    </AuthContext.Provider>
  );
}
