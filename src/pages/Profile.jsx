import React from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import { useContext, useEffect, useState } from "react";

import { AuthContext } from "../context/AuthContext";
function Profile() {
  const { user } = useContext(AuthContext);
  const [privateInfo, setPrivateInfo] = useState("");

  useEffect(() => {
    async function getPrivateInfo() {
      if (user) {
        const token = localStorage.getItem("token");

        try {
          const userInfo = await axios.get(
            `http://localhost:3000/660/private-content`,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
            },
          );
          setPrivateInfo(userInfo.data);
        } catch (error) {
          console.error(error);
        }
      }
    }
    getPrivateInfo();
  }, []);

  return (
    <>
      <h1>Profielpagina</h1>
      <section>
        <h2>Gegevens</h2>
        <p>
          <strong>Gebruikersnaam:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </section>
      <section>
        <h2>Strikt geheime profiel-content</h2>
        <p>{privateInfo ? privateInfo.content : "Geen info beschikbaar"}</p>
      </section>
      <p>
        Terug naar de <Link to="/">Homepagina</Link>
      </p>
    </>
  );
}

export default Profile;
