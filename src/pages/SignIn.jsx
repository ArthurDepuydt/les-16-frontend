import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

function SignIn() {
  const { login } = useContext(AuthContext);

  const [mail, setMail] = useState(null);

  return (
    <>
      <h1>Inloggen</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab alias cum
        debitis dolor dolore fuga id molestias qui quo unde?
      </p>

      <form onSubmit={(e) => login(e, mail)}>
        <label htmlFor="email">Emailadres</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={(e) => setMail(e.target.value)}
        />

        <label htmlFor="password">Wachtwoord</label>
        <input type="password" id="password" name="password" />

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
