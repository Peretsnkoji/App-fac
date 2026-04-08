import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api/api";

export default function LoginPage() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("1234");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const result = await apiFetch("/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
      });

      if (result.token) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("user", JSON.stringify(result.user));
        navigate("/dashboard");
      } else {
        setMessage(result.message || "Connexion échouée");
      }
    } catch {
      setMessage("Serveur inaccessible");
    }
  }

  return (
    <div className="center-page">
      <div className="box small-box">
        <h1>Connexion</h1>
        <form onSubmit={handleSubmit}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Nom d'utilisateur" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" />
          <button type="submit">Se connecter</button>
        </form>
        <p>{message}</p>
      </div>
    </div>
  );
}