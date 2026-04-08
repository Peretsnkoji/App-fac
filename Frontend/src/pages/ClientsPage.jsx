import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", address: "", nif: "" });
  const [message, setMessage] = useState("");

  async function loadClients() {
    const result = await apiFetch("/clients");
    setClients(result);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await apiFetch("/clients", {
      method: "POST",
      body: JSON.stringify(form)
    });

    setForm({ name: "", phone: "", address: "", nif: "" });
    setMessage("Client ajouté");
    loadClients();
  }

  useEffect(() => {
    loadClients();
  }, []);

  return (
    <Layout title="Clients">
      <div className="grid-2">
        <div className="box">
          <h2>Nouveau client</h2>
          <form onSubmit={handleSubmit}>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Téléphone" />
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Adresse" />
            <input value={form.nif} onChange={(e) => setForm({ ...form, nif: e.target.value })} placeholder="NIF client" />
            <button type="submit">Ajouter</button>
          </form>
          <p>{message}</p>
        </div>

        <div className="box">
          <h2>Liste des clients</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Téléphone</th>
                <th>Adresse</th>
                <th>NIF</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>{c.address}</td>
                  <td>{c.nif}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}