import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { apiFetch } from "../api/api";
import { openDB, getOfflineSales, clearOfflineSales } from "../store/localdb";

export default function DashboardPage() {
  const [data, setData] = useState({ productsCount: 0, clientsCount: 0, salesCount: 0, stockValue: 0 });
  const [message, setMessage] = useState("");
  const [network, setNetwork] = useState(navigator.onLine ? "En ligne" : "Hors ligne");

  async function loadDashboard() {
    const result = await apiFetch("/dashboard");
    setData(result);
  }

  async function syncSales() {
    if (!navigator.onLine) {
      setMessage("Hors ligne");
      return;
    }

    const offlineSales = await getOfflineSales();
    if (!offlineSales.length) return;

    const result = await apiFetch("/sales/sync", {
      method: "POST",
      body: JSON.stringify({ offlineSales })
    });

    await clearOfflineSales();
    setMessage(`${result.synced} vente(s) synchronisée(s)`);
  }

  useEffect(() => {
    openDB().then(loadDashboard);

    function onOnline() {
      setNetwork("En ligne");
      syncSales().then(loadDashboard);
    }

    function onOffline() {
      setNetwork("Hors ligne");
    }

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  return (
    <Layout title="POS V7">
      <div className="cards">
        <StatCard title="Produits" value={data.productsCount} />
        <StatCard title="Clients" value={data.clientsCount} />
        <StatCard title="Ventes" value={data.salesCount} />
        <StatCard title="Valeur stock" value={data.stockValue} />
      </div>

      <div className="box">
        <h3>Réseau</h3>
        <p>{network}</p>
      </div>

      <div className="box">
        <h3>Message</h3>
        <p>{message}</p>
      </div>
    </Layout>
  );
}