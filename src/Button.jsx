import { useState } from 'react';

export const Button = ({ nombre, email, mensaje, onSuccess, className = '' }) => {
  const [estado, setEstado] = useState('idle'); // 'idle' | 'enviando' | 'ok' | 'error'

  const handleEnviar = async (e) => {
    e.preventDefault();

    if (!nombre?.trim() || !email?.trim() || !mensaje?.trim()) {
      alert('Por favor, completá todos los campos.');
      return;
    }

    setEstado('enviando');

    try {
      const response = await fetch('https://formsubmit.co/ajax/aguilar.daniel.gonzalo@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'Nueva consulta - Herbario Químico Artesanal',
          _captcha: 'false',
          Nombre: nombre,
          Correo: email,
          Mensaje: mensaje,
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setEstado('ok');
        if (onSuccess) onSuccess();
      } else {
        setEstado('error');
      }
    } catch (error) {
      console.error('Error al enviar:', error);
      setEstado('error');
    }
  };

  return (
    <div>
      <button
        type="submit"
        onClick={handleEnviar}
        disabled={estado === 'enviando'}
        className={className}
      >
        {estado === 'enviando' ? 'Enviando...' : 'Enviar Mensaje'}
      </button>

      {estado === 'ok' && (
        <p style={{ color: 'green', marginTop: '8px' }}>
          Mensaje enviado correctamente.
        </p>
      )}
      {estado === 'error' && (
        <p style={{ color: 'red', marginTop: '8px' }}>
          Hubo un error al enviar. Intentá nuevamente.
        </p>
      )}
    </div>
  );
};