// src/pages/Acerca.tsx
import React from 'react';

const Acerca: React.FC = () => {
  return (
    <div style={{
      padding: '20px',
      display: 'flex',
      justifyContent: 'center'
    }}>
      
      {/* Tarjeta estilo carta */}
      <div style={{
        maxWidth: '800px',
        background: 'white',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
        fontFamily: 'Segoe UI, Arial, sans-serif',
        lineHeight: 1.7
      }}>
        
        <h1 style={{
          textAlign: 'center',
          marginBottom: '20px',
          fontSize: '32px',
          color: '#333',
          letterSpacing: '1px'
        }}>
          Acerca de PROHOME
        </h1>

        <p style={{ fontSize: '18px', color: '#444' }}>
          En <strong>PROHOME</strong> somos una empresa dedicada a la venta de 
          productos para el hogar y artículos de uso diario. Nuestro objetivo es 
          ofrecer soluciones prácticas, accesibles y de alta calidad para mejorar 
          la comodidad, funcionalidad y estilo de cada hogar.
        </p>

        <p style={{ fontSize: '18px', color: '#444' }}>
          Trabajamos con una amplia variedad de productos que incluyen artículos 
          de organización, decoración, cocina, limpieza, iluminación, herramientas 
          básicas, accesorios domésticos y mucho más. Cada producto es seleccionado 
          cuidadosamente para garantizar durabilidad, utilidad y satisfacción total.
        </p>

        <p style={{ fontSize: '18px', color: '#444' }}>
          En PROHOME creemos que un hogar bien equipado hace la vida más sencilla.  
          Por eso nos comprometemos a brindar un servicio confiable, atención 
          personalizada y precios competitivos, permitiendo que cada persona pueda 
          mejorar su espacio sin complicaciones.
        </p>

        <p style={{ fontSize: '18px', color: '#444' }}>
          Gracias por confiar en nosotros. Estamos en constante crecimiento y 
          expansión, siempre buscando nuevas alternativas y productos que se adapten 
          a las necesidades de nuestros clientes.
        </p>

        <p style={{ fontSize: '16px', color: '#555', marginTop: '20px', fontStyle: 'italic' }}>
          Puedes modificar este texto fácilmente a tu gusto, agregar imágenes, enlaces 
          o cualquier contenido adicional que desees.
        </p>

        {/* --- SECCIÓN DEL LOGO AL FINAL --- */}
        <div style={{
          marginTop: '40px',
          textAlign: 'center',
        }}>
          <img 
            src="src/img/foto32_90.jpg" 
            alt="Logo de PROHOME" 
            style={{ width: '80px', opacity: 0.9 }}
          />
          <p style={{ fontSize: '14px', color: '#777', marginTop: '8px' }}>
            PROHOME – Calidad y soluciones para tu hogar.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Acerca;
