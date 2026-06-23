import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [mail, setMail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");
  const navigate = useNavigate();

  async function signUpFunction(e) {
    e.preventDefault();

    try {
      const signUpPost = await axios.post("http://localhost:3000/register", {
        email: mail,
        password: password,
        username: username,
      });
      setResult(signUpPost.data);
      navigate("/signin");
    } catch (error) {
      console.error(error.response.data);
    }

    console.log(
      `Gebruiker is geregistreerd! Gebruikersnaam: ${username}, Emailadres: ${mail}, Wachtwoord: ${password}`,
    );
  }

  return (
    <>
      <h1>Registreren</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur
        atque consectetur, dolore eaque eligendi harum, numquam, placeat
        quisquam repellat rerum suscipit ullam vitae. A ab ad assumenda,
        consequuntur deserunt doloremque ea eveniet facere fuga illum in numquam
        quia reiciendis rem sequi tenetur veniam?
      </p>
      <form onSubmit={signUpFunction}>
        <label htmlFor="username">Gebruikersnaam</label>
        <input
          type="text"
          id="username"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label htmlFor="email">Emailadres</label>
        <input
          type="email"
          id="email"
          name="email"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
        />

        <label htmlFor="password">Wachtwoord</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Registreren</button>
      </form>
      <p>
        Heb je al een account? Je kunt je <Link to="/signin">hier</Link>{" "}
        inloggen.
      </p>
    </>
  );
}

export default SignUp;
