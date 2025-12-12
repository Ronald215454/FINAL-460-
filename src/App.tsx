import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Páginas nuevas
import Home from './pages/Home';
import Producto from './pages/Producto';
import Contacto from './pages/Contacto';
import Acerca from './pages/Acerca';

// Páginas antiguas (si aún las necesitas)
import Services from './pages/Services';
import About from './pages/About';
import ContactForm from './pages/ContactForm';
import Display from './pages/Display';

import { LangProvider } from './i18n';
import { ThemeProvider } from './theme';

const App: React.FC = () => {
  return (
    <LangProvider>
      <ThemeProvider>
        <div className="app-root">
          <Navbar />
          <Routes>
            {/* Nuevas rutas */}
            <Route path="/" element={<Home />} />
            <Route path="/producto" element={<Producto />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/acerca" element={<Acerca />} />

            {/* Rutas antiguas (opcional, si las quieres mantener) */}
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/display" element={<Display />} />
          </Routes>
          <footer className="site-footer">© 2025 INF460 — Grupo 1</footer>
        </div>
      </ThemeProvider>
    </LangProvider>
  );
};

export default App;
