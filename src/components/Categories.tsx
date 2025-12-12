// src/components/Categories.tsx
import React from 'react';

const categories = [
  { img: 'src/img/filename648.png', name: 'Plantas Artificiales' },
  { img: 'src/img/filename650.png', name: 'Ferretería' },
  { img: 'src/img/filename649.png', name: 'Cocina' },
];

const Categories: React.FC = () => {
  return (
    <section className="categories">
      {categories.map((cat, i) => (
        <div key={i} className="cat-card">
          <img src={cat.img} alt={cat.name} />
          <p>{cat.name}</p>
        </div>
      ))}
    </section>
  );
};

export default Categories;
