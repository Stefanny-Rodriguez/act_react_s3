export default function Electronicos() {
  const productos = [
    { nombre: "iPhone 15 Pro", precio: "$999", descripcion: "El smartphone más avanzado de Apple" },
    { nombre: "MacBook Pro M3", precio: "$1999", descripcion: "Laptop profesional con chip M3" },
    { nombre: "iPad Air", precio: "$599", descripcion: "Tablet versátil para trabajo y creatividad" }
  ];

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Productos > Electrónicos</h1>
      <p style={{ marginBottom: '1rem', color: '#666' }}>
        {productos.length} productos encontrados
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {productos.map((producto, index) => (
          <div
            key={index}
            style={{
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: '#fff'
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{producto.nombre}</h3>
            <p style={{ margin: '0 0 0.5rem 0', color: '#0070f3', fontWeight: 'bold' }}>
              {producto.precio}
            </p>
            <p style={{ margin: '0', color: '#666' }}>{producto.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
