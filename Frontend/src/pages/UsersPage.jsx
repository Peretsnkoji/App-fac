import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [outlets, setOutlets] = useState([]);
  const [form, setForm] = useState({ username: "", password: "", role: "cashier", outlet_id: "" });
  const [message, setMessage] = useState("");

  async function loadData() {
    const [usersData, outletsData] = await Promise.all([
      apiFetch("/users"),
      apiFetch("/outlets")
    ]);
    setUsers(usersData || []);
    setOutlets(outletsData || []);
    if (!form.outlet_id && outletsData?.length) {
      setForm((prev) => ({ ...prev, outlet_id: String(outletsData[0].id) }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await apiFetch("/users", {
      method: "POST",
      body: JSON.stringify(form)
    });
    setForm({ username: "", password: "", role: "cashier", outlet_id: form.outlet_id });
    setMessage("Utilisateur créé");
    loadData();
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Layout title="Utilisateurs">
      <div className="grid-2">
        <div className="box">
          <h2>Nouvel utilisateur</h2>
          <form onSubmit={handleSubmit}>
            <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Nom utilisateur" />
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Mot de passe" />
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="cashier">Caissier</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
            <select value={form.outlet_id} onChange={(e) => setForm({ ...form, outlet_id: e.target.value })}>
              {outlets.map((outlet) => (
                <option key={outlet.id} value={outlet.id}>{outlet.name}</option>
              ))}
            </select>
            <button type="submit">Créer</button>
          </form>
          <p>{message}</p>
        </div>

        <div className="box">
          <h2>Liste des utilisateurs</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Rôle</th>
                <th>Point de vente</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.role}</td>
                  <td>{user.outlet_id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}