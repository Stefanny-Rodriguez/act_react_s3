export default function Contacto() {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Contacto</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
        ¿Tienes alguna pregunta o sugerencia? ¡Nos encantaría escucharte!
      </p>
      
      <div style={{ 
        padding: '2rem', 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Información de Contacto</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p><strong>Email:</strong> contacto@miapp.com</p>
          <p><strong>Teléfono:</strong> +1 (555) 123-4567</p>
          <p><strong>Dirección:</strong> 123 Calle Principal, Ciudad, País</p>
          <p><strong>Horario:</strong> Lunes a Viernes, 9:00 AM - 6:00 PM</p>
        </div>
      </div>
      
      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>¿Por qué contactarnos?</h3>
        <ul style={{ paddingLeft: '1.5rem' }}>
          <li>Soporte técnico para nuestros productos</li>
          <li>Consultas sobre desarrollo web</li>
          <li>Colaboraciones y proyectos</li>
          <li>Feedback y sugerencias</li>
        </ul>
      </div>
    </div>
  );
}
