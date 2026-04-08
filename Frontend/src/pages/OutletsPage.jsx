import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function OutletsPage() {
  const [outlets, setOutlets] = useState([]);
  const [form, setForm] = useState({
    name: "",
    outlet_type: "boutique",
    address: "",
    phone: ""
  });
  const [message, setMessage] = useState("");

  async function loadOutlets() {
    const result = await apiFetch("/outlets");
    setOutlets(result);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await apiFetch("/outlets", {
      method: "POST",
      body: JSON.stringify(form)
    });

    setForm({ name: "", outlet_type: "boutique", address: "", phone: "" });
    setMessage("Point de vente ajouté");
    loadOutlets();
  }

  useEffect(() => {
    loadOutlets();
  }, []);

  return (
    <Layout title="Points de vente">
      <div className="grid-2">
        <div className="box">
          <h2>Nouveau point de vente</h2>
          <form onSubmit={handleSubmit}>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom du point de vente" />
            <select value={form.outlet_type} onChange={(e) => setForm({ ...form, outlet_type: e.target.value })}>
              <option value="boutique">Boutique</option>
              <option value="pharmacie">Pharmacie</option>
              <option value="supermarche">Supermarché</option>
              <option value="quincaillerie">Quincaillerie</option>
              <option value="autre">Autre</option>
            </select>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Adresse" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Téléphone" />
            <button type="submit">Créer</button>
          </form>
          <p>{message}</p>
        </div>

        <div className="box">
          <h2>Liste des points de vente</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Type</th>
                <th>Adresse</th>
              </tr>
            </thead>
            <tbody>
              {outlets.map((outlet) => (
                <tr key={outlet.id}>
                  <td>{outlet.id}</td>
                  <td>{outlet.name}</td>
                  <td>{outlet.outlet_type}</td>
                  <td>{outlet.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}