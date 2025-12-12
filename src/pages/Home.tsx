import React from 'react';
import Header from '../components/Header';
import BannerProHome from '../components/BannerProHome';
import Categories from '../components/Categories';
import Products from '../components/Products';
import FooterProHome from '../components/FooterProHome';

import Banner from '../components/Banner';
import Card from '../components/Card';
import { useLang } from '../i18n';

const Home: React.FC = () => {
  const { t } = useLang();

  return (
    <>
      {/* Header de Pro Home */}
      <Header />

      {/* Banner con fondo en movimiento */}
      <Banner />

      {/* Sección de tarjetas informativas */}
      <main>
        <section className="cards">
          <Card title="Design">Design similar to provided mockup</Card>
          <Card title="Responsive">Works on desktop and mobile</Card>
          <Card title="Reusable">Shared components and routes</Card>
        </section>
      </main>

      {/* Banner y secciones de Pro Home */}
      <BannerProHome />
      <Categories />
      <Products />

      {/* Footer de Pro Home */}
      <FooterProHome />
    </>
  );
};

export default Home;
