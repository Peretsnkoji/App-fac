import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function OutletSettingsPage() {
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");

  async function load() {
    const data = await apiFetch("/settings");
    setForm(data || {});
  }

  async function save(e) {
    e.preventDefault();

    await apiFetch("/settings", {
      method: "PUT",
      body: JSON.stringify(form)
    });

    setMessage("Paramètres enregistrés");
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <Layout title="Paramètres DGI">
      <div className="box">
        <form onSubmit={save}>
          <input placeholder="Nom vendeur" value={form.seller_name || ""} onChange={e => setForm({...form, seller_name:e.target.value})}/>
          <input placeholder="NIF" value={form.seller_nif || ""} onChange={e => setForm({...form, seller_nif:e.target.value})}/>
          <input placeholder="RCCM" value={form.seller_rccm || ""} onChange={e => setForm({...form, seller_rccm:e.target.value})}/>
          <input placeholder="Adresse" value={form.seller_address || ""} onChange={e => setForm({...form, seller_address:e.target.value})}/>
          <input placeholder="Device ID" value={form.device_id || ""} onChange={e => setForm({...form, device_id:e.target.value})}/>
          <input placeholder="API URL" value={form.api_base_url || ""} onChange={e => setForm({...form, api_base_url:e.target.value})}/>
          <input placeholder="API Key" value={form.api_key || ""} onChange={e => setForm({...form, api_key:e.target.value})}/>
          <input placeholder="API Secret" value={form.api_secret || ""} onChange={e => setForm({...form, api_secret:e.target.value})}/>
          <input placeholder="Client ID" value={form.client_id || ""} onChange={e => setForm({...form, client_id:e.target.value})}/>
          <input placeholder="Client Secret" value={form.client_secret || ""} onChange={e => setForm({...form, client_secret:e.target.value})}/>
          <select value={form.environment || "sandbox"} onChange={e => setForm({...form, environment:e.target.value})}>
            <option value="sandbox">Test</option>
            <option value="production">Production</option>
          </select>
          <label className="checkbox-row">
            <input type="checkbox" checked={!!form.is_enabled} onChange={e => setForm({...form, is_enabled:e.target.checked})} />
            Activer la fiscalisation DGI
          </label>
          <button type="submit">Enregistrer</button>
        </form>
        <p>{message}</p>
      </div>
    </Layout>
  );
}