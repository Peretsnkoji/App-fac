import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import TicketView from "../components/TicketView";
import { apiFetch } from "../api/api";
import { openDB, saveOfflineSale } from "../store/localdb";

export default function CaissePage() {
  const [products, setProducts] = useState([]);
  const [clients, setClients] = useState([]);
  const [clientId, setClientId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [lastSale, setLastSale] = useState(null);

  async function loadData() {
    const productsData = await apiFetch("/products");
    const clientsData = await apiFetch("/clients");
    setProducts(productsData || []);
    setClients(clientsData || []);
    if (productsData?.[0]) setProductId(String(productsData[0].id));
  }

  function addToCart() {
    const product = products.find((p) => String(p.id) === String(productId));
    if (!product || quantity <= 0) return;

    setCart((prev) => {
      const found = prev.find((i) => i.product_id === product.id);
      if (found) {
        return prev.map((i) =>
          i.product_id === product.id ? { ...i, quantity: i.quantity + Number(quantity) } : i
        );
      }
      return [...prev, { product_id: product.id, product_name: product.name, price: product.price, quantity: Number(quantity) }];
    });
  }

  function removeItem(product_id) {
    setCart((prev) => prev.filter((i) => i.product_id !== product_id));
  }

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  async function saveSale() {
    if (!cart.length) {
      setMessage("Panier vide");
      return;
    }

    const sale = {
      client_id: clientId || null,
      items: cart.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity
      }))
    };

    if (navigator.onLine) {
      const result = await apiFetch("/sales", {
        method: "POST",
        body: JSON.stringify(sale)
      });

      setLastSale(result);
      setMessage(result.dgi_status === "approved" ? "Vente fiscalisée avec succès" : "Vente enregistrée, fiscalisation en attente");
      setCart([]);
      loadData();
    } else {
      await saveOfflineSale(sale);
      setMessage("Vente sauvegardée offline, fiscalisation en attente");
      setLastSale(null);
      setCart([]);
    }
  }

  function printTicket() {
    window.print();
  }

  useEffect(() => {
    openDB().then(loadData);
  }, []);

  return (
    <Layout title="Caisse">
      <div className="grid-2">
        <div className="box">
          <h2>Nouvelle vente</h2>

          <label>Client</label>
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">Client comptoir</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <label>Produit</label>
          <select value={productId} onChange={(e) => setProductId(e.target.value)}>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} - {p.price} FC - Stock {p.stock}
              </option>
            ))}
          </select>

          <label>Quantité</label>
          <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />

          <button onClick={addToCart}>Ajouter au panier</button>
          <p>{message}</p>
        </div>

        <div className="box">
          <h2>Panier</h2>
          <table>
            <thead>
              <tr>
                <th>Produit</th>
                <th>Qté</th>
                <th>Prix</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.product_id}>
                  <td>{item.product_name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>{item.price * item.quantity}</td>
                  <td><button onClick={() => removeItem(item.product_id)}>Retirer</button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Total : {total} FC</h3>
          <div className="actions-row">
            <button onClick={saveSale}>Valider</button>
            <button onClick={printTicket}>Imprimer</button>
          </div>
        </div>
      </div>

      <div className="box">
        <h2>Ticket</h2>
        <TicketView
          sale={lastSale}
          cart={cart}
          clientName={clients.find((c) => String(c.id) === String(clientId))?.name}
        />
      </div>
    </Layout>
  );
}