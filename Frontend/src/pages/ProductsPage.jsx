import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { apiFetch } from "../api/api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ id: "", sku: "", name: "", category: "", price: "", stock: "", tax_rate: 16 });
  const [message, setMessage] = useState("");

  async function loadProducts() {
    const result = await apiFetch(`/products?search=${encodeURIComponent(search)}`);
    setProducts(result);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const body = JSON.stringify({
      sku: form.sku,
      name: form.name,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      tax_rate: Number(form.tax_rate)
    });

    if (form.id) {
      await apiFetch(`/products/${form.id}`, { method: "PUT", body });
      setMessage("Produit modifié");
    } else {
      await apiFetch("/products", { method: "POST", body });
      setMessage("Produit ajouté");
    }

    setForm({ id: "", sku: "", name: "", category: "", price: "", stock: "", tax_rate: 16 });
    loadProducts();
  }

  async function deleteProduct(id) {
    await apiFetch(`/products/${id}`, { method: "DELETE" });
    loadProducts();
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <Layout title="Produits">
      <div className="grid-2">
        <div className="box">
          <h2>Recherche</h2>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher" />
          <button onClick={loadProducts}>Rechercher</button>
        </div>

        <div className="box">
          <h2>Ajouter / Modifier</h2>
          <form onSubmit={handleSubmit}>
            <input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="SKU" />
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom" />
            <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Catégorie" />
            <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Prix" />
            <input value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="Stock" />
            <input value={form.tax_rate} onChange={(e) => setForm({ ...form, tax_rate: e.target.value })} placeholder="TVA %" />
            <button type="submit">Enregistrer</button>
          </form>
          <p>{message}</p>
        </div>
      </div>

      <div className="box">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>SKU</th>
              <th>Nom</th>
              <th>Catégorie</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>TVA</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.sku}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.price}</td>
                <td>{p.stock}</td>
                <td>{p.tax_rate}</td>
                <td>
                  <button onClick={() => setForm({
                    id: p.id,
                    sku: p.sku || "",
                    name: p.name,
                    category: p.category || "",
                    price: p.price,
                    stock: p.stock,
                    tax_rate: p.tax_rate ?? 16
                  })}>Modifier</button>
                  <button onClick={() => deleteProduct(p.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}