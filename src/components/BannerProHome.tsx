// src/components/BannerProHome.tsx
import React from 'react';

const BannerProHome: React.FC = () => {
  return (
    <section className="banner">
      <img
        src="src/img/presentaciones0_8059.jpeg"
        alt="Banner"
        style={{ width: '100%', maxHeight: 400, objectFit: 'cover' }}
      />
      <div className="banner-text">
        <h1>Pro Home — Productos para tu hogar</h1>
        <p>Explora lo mejor para tu casa</p>
      </div>
    </section>
  );
};

export default BannerProHome;
