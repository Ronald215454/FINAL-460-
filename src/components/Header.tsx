import React from 'react';

const Header: React.FC = () => {
  return (
    <header style={{ backgroundColor: '#e85a4f', padding: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src="src/img/favicon.ico" alt="Logo" style={{ height: '40px' }} />
          <span style={{ fontWeight: 'bold', fontSize: '20px' }}>
            PRO<span style={{ color: '#ab6525ff' }}>HOME</span>
          </span>
        </div>

        {/* Botón menú */}
        <button style={{ fontSize: '24px', background: 'none', border: 'none', color: 'white' }}>☰</button>
      </div>

      {/* Navegación */}
      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '15px',
        marginTop: '10px'
      }}>
        {['Inicio','Baño','Cocina','Decoración','Iluminación','Ferretería','Jardín','Cotillón','Organización','Limpieza','Mascotas','Infantil','Temporada','Ofertas','Contacto'].map(item => (
          <a
            key={item}
            href="#"
            style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;
