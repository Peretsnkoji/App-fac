import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function ReportPage() {
  const [report, setReport] = useState({ count: 0, total: 0 });

  useEffect(() => {
    apiFetch("/reports/daily").then(setReport);
  }, []);

  return (
    <Layout title="Rapport journalier">
      <div className="box">
        <p>Nombre de ventes : <strong>{report.count}</strong></p>
        <p>Montant total : <strong>{report.total}</strong> FC</p>
      </div>
    </Layout>
  );
}