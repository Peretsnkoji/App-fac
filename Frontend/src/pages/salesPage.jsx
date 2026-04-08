import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function SalesPage() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    apiFetch("/sales").then(setSales);
  }, []);

  return (
    <Layout title="Historique des ventes">
      <div className="box">
        {!sales.length ? (
          <p>Aucune vente enregistrée.</p>
        ) : (
          sales.map((sale) => (
            <div key={sale.id} className="sale-box">
              <h3>Vente #{sale.id}</h3>
              <p><strong>Client :</strong> {sale.client_name || "Client comptoir"}</p>
              <p><strong>Date :</strong> {sale.created_at}</p>
              <p><strong>Total :</strong> {sale.total} FC</p>
              <p><strong>Statut DGI :</strong> {sale.dgi_status}</p>
              <ul>
                {sale.items.map((item) => (
                  <li key={item.id}>
                    {item.product_name} - Qté: {item.quantity} - Prix: {item.unit_price}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}