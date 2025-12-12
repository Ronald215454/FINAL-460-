// src/pages/Producto.tsx
import React, { useState } from "react";

const productos = [
  {
    id: 1,
    imagen: "src/img/productos33_8921.webp",
    desc: "PERCHA 8 EN 1 ORGANISADOR TENDEDERO.",
    precio: 90  
  },
  {
    id: 2,
    imagen: "src/img/productos31_6547.webp",
    desc: "ESPEJO DE CUARTO .",
    precio: 195
  },
  {
    id: 3,
    imagen: "src/img/productos33_4854.webp",
    desc: "ORGANZADOR DE ZAPATOS .",
    precio: 210
  },
  {
    id: 4,
    imagen: "src/img/productos33_8921.webp",
    desc: "PERCHAS ANTIADECENTES.",
    precio: 250
  },
  {
    id: 5,
    imagen: "src/img/productos31_4933.webp",
    desc: "LAMPARA.",
    precio: 45
  }
];

const Producto: React.FC = () => {
  const [sort, setSort] = useState("");
  const [marca, setMarca] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Título */}
      <h1 style={{ fontSize: "34px", fontWeight: "bold", marginBottom: "5px" }}>
        DORMITORIO
      </h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        Explora nuestra selección de productos para tu dormitorio.
      </p>

      {/* Filtros */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "25px" }}>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            padding: "10px",
            backgroundColor: "#333",
            color: "white",
            borderRadius: "6px",
            border: "none"
          }}
        >
          <option value="">Ordenar por precio</option>
          <option value="menor">Menor precio</option>
          <option value="mayor">Mayor precio</option>
        </select>

        <select
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          style={{
            padding: "10px",
            backgroundColor: "#333",
            color: "white",
            borderRadius: "6px",
            border: "none"
          }}
        >
          <option value="">Marca</option>
          <option value="prohome">PROHOME</option>
          <option value="premium">Premium</option>
          <option value="eco">EcoHouse</option>
        </select>
      </div>

      {/* Tarjetas de productos */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "25px"
        }}
      >
        {productos.map((p) => (
          <div
            key={p.id}
            style={{
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "15px",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            }}
          >
            {/* Imagen */}
            <img
              src={p.imagen}
              alt={p.desc}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "12px"
              }}
            />

            {/* Descripción */}
            <p style={{ fontSize: "15px", color: "#444", minHeight: "45px" }}>
              {p.desc}
            </p>

            {/* Precio */}
            <p
              style={{
                fontWeight: "bold",
                fontSize: "18px",
                marginTop: "5px",
                marginBottom: "10px",
                color: "#e85a4f"
              }}
            >
              ${p.precio}.00
            </p>

            {/* Botón Comprar */}
            <button
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#ff6a00",
                border: "none",
                color: "white",
                fontWeight: "bold",
                fontSize: "15px",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "background-color 0.2s"
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#e65a00")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#ff6a00")
              }
            >
              Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Producto;
