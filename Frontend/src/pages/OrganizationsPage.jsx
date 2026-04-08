import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function OrganizationsPage() {
  const [form, setForm] = useState({ name: "", nif: "", rccm: "", address: "", phone: "", email: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    apiFetch("/organizations/current").then((data) => setForm(data || {}));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await apiFetch("/organizations/current", {
      method: "PUT",
      body: JSON.stringify(form)
    });
    setMessage("Organisation enregistrée");
  }

  return (
    <Layout title="Organisation">
      <div className="box">
        <form onSubmit={handleSubmit}>
          <input value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom entreprise" />
          <input value={form.nif || ""} onChange={(e) => setForm({ ...form, nif: e.target.value })} placeholder="NIF" />
          <input value={form.rccm || ""} onChange={(e) => setForm({ ...form, rccm: e.target.value })} placeholder="RCCM" />
          <input value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Adresse" />
          <input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Téléphone" />
          <input value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
          <button type="submit">Enregistrer</button>
        </form>
        <p>{message}</p>
      </div>
    </Layout>
  );
}