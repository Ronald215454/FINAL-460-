// src/pages/Contacto.tsx
import React, { useState } from 'react';

const Contacto: React.FC = () => {
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    pais: '',        // ← AGREGADO
    asunto: '',
    mensaje: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Gracias ${form.nombre} ${form.apellido}, tu mensaje ha sido enviado.`);
    setForm({
      nombre: '',
      apellido: '',
      telefono: '',
      email: '',
      pais: '',
      asunto: '',
      mensaje: ''
    });
  };

  return (
    <div style={{
      padding: '20px',
      maxWidth: '600px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>
      
      {/* Encabezado */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <h1>Contáctanos</h1>
        <p>Contacte con nuestro equipo y en muy breve le daremos una respuesta. Gracias por su tiempo.</p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

        {/* Primera fila: Nombre + Apellido */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '5px' }}
          />
          <input
            type="text"
            name="apellido"
            placeholder="Apellido"
            value={form.apellido}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '5px' }}
          />
        </div>

        {/* Segunda fila: Teléfono + Email */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '5px' }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ flex: 1, padding: '5px' }}
          />
        </div>

        {/* País */}
        <select
          name="pais"
          value={form.pais}
          onChange={handleChange}
          required
          style={{
            padding: '8px',
            backgroundColor: '#333',
            color: 'white',
            border: '1px solid #555',
            borderRadius: '4px'
          }}
        >
          <option value="">Seleccione su país</option>
          <option value="Bolivia">Bolivia</option>
          <option value="Argentina">Argentina</option>
          <option value="Chile">Chile</option>
          <option value="Perú">Perú</option>
          <option value="Brasil">Brasil</option>
          <option value="México">México</option>
          <option value="España">España</option>
        </select>

        {/* Asunto */}
        <input
          type="text"
          name="asunto"
          placeholder="Asunto"
          value={form.asunto}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />

        {/* Mensaje */}
        <textarea
          name="mensaje"
          placeholder="Mensaje"
          value={form.mensaje}
          onChange={handleChange}
          required
          rows={5}
          style={{ padding: '5px' }}
        />

        {/* Botón Enviar */}
        <button
          type="submit"
          style={{
            padding: '10px',
            backgroundColor: '#e85a4f',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Enviar
        </button>

        {/* Texto debajo del botón */}
        <p style={{ marginTop: '15px', fontSize: '14px', color: '#555', textAlign: 'center' }}>
          Los datos suministrados y recopilados son confidenciales y serán tratados con privacidad.
          Gracias por el interés.
        </p>
      </form>

      {/* Información y logo alineados a la izquierda */}
      <div style={{
        marginTop: '30px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
      }}>
        <img src="src/img/foto32_90.jpg" alt="Logo" style={{ width: '50px' }} />
        <div>
          <p style={{ margin: 0 }}>watsapp: +2900 7264 . 97 497 597 </p>
          <p style={{ margin: 0 }}>Cerro largo 1173 entre Av. Libertadores y Cuareim, Centro, Montevideo Uruguay</p>
        </div>
      </div>
    </div>
  );
};

export default Contacto;
