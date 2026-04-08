import { Link } from "react-router-dom";
import { logout } from "../api/api";
import OutletSwitcher from "./OutletSwitcher";

export default function Layout({ title, children }) {
  return (
    <div>
      <header className="topbar">
        <h1>{title}</h1>
        <div className="topbar-row">
          <OutletSwitcher />
        </div>
        <nav>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/organizations">Organisation</Link>
          <Link to="/outlets">Points de vente</Link>
          <Link to="/settings">Paramètres DGI</Link>
          <Link to="/products">Produits</Link>
          <Link to="/clients">Clients</Link>
          <Link to="/users">Utilisateurs</Link>
          <Link to="/caisse">Caisse</Link>
          <Link to="/sales">Ventes</Link>
          <Link to="/fiscalisation">Fiscalisation</Link>
          <Link to="/report">Rapport</Link>
          <button onClick={logout}>Déconnexion</button>
        </nav>
      </header>
      <main className="container">{children}</main>
    </div>
  );
}