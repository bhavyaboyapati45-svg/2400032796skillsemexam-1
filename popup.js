import { useState } from "react";

const products = [
  {
    id: 1,
    name: "KL University Hoodie",
    price: 899,
    desc: "Premium cotton hoodie with university logo.",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
  },
  {
    id: 2,
    name: "Engineering Textbook Set",
    price: 2499,
    desc: "Complete first-year engineering books.",
    img: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800",
  },
  {
    id: 3,
    name: "Scientific Calculator",
    price: 1299,
    desc: "Advanced calculator for engineering students.",
    img: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800",
  },
];

export default function KLUniversityStore() {
  const [item, setItem] = useState(null);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", background: "#f5f5f5", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", color: "#2563eb" }}>KL University Store</h2>

      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {products.map((p) => (
          <div
            key={p.id}
            onClick={() => setItem(p)}
            style={{
              background: "#fff",
              borderRadius: 10,
              boxShadow: "0 2px 6px #ccc",
              padding: 10,
              cursor: "pointer",
            }}
          >
            <img
              src={p.img}
              alt={p.name}
              style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 6 }}
            />
            <h4>{p.name}</h4>
            <p style={{ color: "#666" }}>{p.desc}</p>
            <b style={{ color: "#2563eb" }}>₹{p.price}</b>
          </div>
        ))}
      </div>

      {item && (
        <div
          onClick={() => setItem(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 10,
              width: "90%",
              maxWidth: 400,
            }}
          >
            <button
              onClick={() => setItem(null)}
              style={{
                float: "right",
                border: "none",
                background: "none",
                fontSize: 20,
                cursor: "pointer",
              }}
            >
              ×
            </button>

            <img
              src={item.img}
              alt={item.name}
              style={{ width: "100%", borderRadius: 8 }}
            />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <b style={{ color: "#2563eb" }}>₹{item.price}</b>
          </div>
        </div>
      )}
    </div>
  );
}

