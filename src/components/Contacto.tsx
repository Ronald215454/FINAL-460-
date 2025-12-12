// src/pages/Contacto.tsx
import React, { useState } from 'react';

const Contacto: React.FC = () => {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Gracias ${form.nombre}, tu mensaje ha sido enviado.`);
    setForm({ nombre: '', email: '', mensaje: '' });
    // Aquí puedes enviar el formulario a tu backend
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Formulario de Contacto</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={handleChange}
          required
          style={{ padding: '5px' }}
        />
        <textarea
          name="mensaje"
          placeholder="Mensaje"
          value={form.mensaje}
          onChange={handleChange}
          required
          rows={5}
          style={{ padding: '5px' }}
        />
        <button type="submit" style={{ padding: '5px 10px' }}>Enviar</button>
      </form>
    </div>
  );
};

export default Contacto;
