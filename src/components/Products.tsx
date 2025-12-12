// src/components/Products.tsx
import React from 'react';

interface Product {
  img: string;
  title: string;
  price: string;
}

const products: Product[] = [
  { img: 'src/img/productos33_8495.webp', title: 'Mopa Trapeador con Escurridor', price: '$290' },
  { img: 'src/img/productos31_5098.webp', title: 'Panel WPC Decorativo', price: '$1750' },
  // agrega todos los demás productos aquí
];

const Products: React.FC = () => {
  return (
    <section className="products">
      <h2>Destacados</h2>
      <div className="product-grid">
        {products.map((p, i) => (
          <div key={i} className="product-card">
            <img src={p.img} alt={p.title} />
            <h3>{p.title}</h3>
            <p className="price">{p.price}</p>
            <button>Comprar</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
