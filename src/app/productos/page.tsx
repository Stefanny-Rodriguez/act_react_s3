import Link from "next/link";

export default function Productos() {
  const productos = [
    { id: "1", nombre: "Laptop", descripcion: "Laptop de alta gama para trabajo y entretenimiento" },
    { id: "2", nombre: "Smartphone", descripcion: "Smartphone con las últimas tecnologías" },
    { id: "3", nombre: "Tablet", descripcion: "Tablet perfecta para lectura y productividad" }
  ];

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Productos</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
        Descubre nuestra selección de productos tecnológicos de alta calidad.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {productos.map((producto) => (
          <Link
            key={producto.id}
            href={`/productos/${producto.id}`}
            style={{
              textDecoration: 'none',
              color: '#333',
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              display: 'block',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f5f5f5';
              e.currentTarget.style.borderColor = '#0070f3';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = '#ddd';
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#0070f3' }}>{producto.nombre}</h3>
            <p style={{ margin: '0', color: '#666' }}>{producto.descripcion}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
