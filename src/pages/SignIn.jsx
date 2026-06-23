import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

function SignIn() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [mail, setMail] = useState(null);
  const [password, setPassword] = useState(null);
  const [result, setResult] = useState(null);

  async function loginFunction(e) {
    e.preventDefault();

    try {
      const loginPost = await axios.post("http://localhost:3000/login", {
        email: mail,
        password: password,
      });
      setResult(loginPost.data);
      console.log(loginPost.data);
      login(e, mail, loginPost.data.accessToken);
    } catch (error) {
      console.error(error.response);
    }

    console.log(
      `Gebruiker is ingelogd! Emailadres: ${mail}, Wachtwoord: ${password}`,
    );
  }

  return (
    <>
      <h1>Inloggen</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab alias cum
        debitis dolor dolore fuga id molestias qui quo unde?
      </p>

      <form onSubmit={loginFunction}>
        <label htmlFor="email">Emailadres</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={(e) => setMail(e.target.value)}
        />

        <label htmlFor="password">Wachtwoord</label>
        <input
          type="password"
          id="password"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Inloggen</button>
      </form>

      <p>
        Heb je nog geen account? <Link to="/signup">Registreer</Link> je dan
        eerst.
      </p>
    </>
  );
}

export default SignIn;
