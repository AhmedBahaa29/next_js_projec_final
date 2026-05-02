"use client";

import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  category: "",
  price: "",
};

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data.products || []);
    } catch {
      setMessage("Failed to load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();

        if (isMounted) {
          setProducts(data.products || []);
        }
      } catch {
        if (isMounted) {
          setMessage("Failed to load products.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price),
    };

    const url = editingId ? `/api/products/${editingId}` : "/api/products";
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong.");
        return;
      }

      setMessage(editingId ? "Product updated successfully." : "Product added successfully.");
      resetForm();
      setLoading(true);
      fetchProducts();
    } catch {
      setMessage("Request failed.");
    }
  }

  function handleEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
    });
    setMessage("");
  }

  async function handleDelete(id) {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Delete failed.");
        return;
      }

      if (editingId === id) {
        resetForm();
      }

      setMessage("Product deleted successfully.");
      setLoading(true);
      fetchProducts();
    } catch {
      setMessage("Delete request failed.");
    }
  }

  return (
    <section className="grid">
      <div className="card">
        <h2>{editingId ? "Update Product" : "Add Product"}</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <div className="actions">
            <button type="submit">{editingId ? "Save Changes" : "Create Product"}</button>
            {editingId ? (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        {message ? <p className="message">{message}</p> : null}
      </div>

      <div className="card">
        <div className="listHeader">
          <h2>Products</h2>
          <button
            className="secondary"
            onClick={() => {
              setLoading(true);
              fetchProducts();
            }}
          >
            Refresh
          </button>
        </div>

        {loading ? <p>Loading products...</p> : null}

        {!loading && products.length === 0 ? <p>No products found.</p> : null}

        <div className="productList">
          {products.map((product) => (
            <article className="productItem" key={product.id}>
              <div>
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <strong>${product.price}</strong>
              </div>

              <div className="itemActions">
                <button type="button" className="secondary" onClick={() => handleEdit(product)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => handleDelete(product.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
