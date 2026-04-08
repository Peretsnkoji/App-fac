import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function FiscalisationPage() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    apiFetch("/sales").then(setSales);
  }, []);

  const pending = useMemo(() => sales.filter((s) => s.dgi_status === "pending"), [sales]);
  const approved = useMemo(() => sales.filter((s) => s.dgi_status === "approved"), [sales]);
  const rejected = useMemo(() => sales.filter((s) => s.dgi_status === "rejected"), [sales]);

  function Section({ title, items }) {
    return (
      <div className="box">
        <h2>{title}</h2>
        {!items.length ? (
          <p>Aucune vente</p>
        ) : (
          items.map((s) => (
            <div key={s.id} className="sale-box">
              <p>Vente #{s.id}</p>
              <p>Total : {s.total}</p>
              <p>Statut DGI : {s.dgi_status}</p>
              <p>N° DGI : {s.dgi_invoice_number || "-"}</p>
              <p>Code vérification : {s.dgi_verification_code || "-"}</p>
            </div>
          ))
        )}
      </div>
    );
  }

  return (
    <Layout title="Fiscalisation">
      <Section title="En attente" items={pending} />
      <Section title="Approuvées" items={approved} />
      <Section title="Rejetées" items={rejected} />
    </Layout>
  );
}