export default function Ropa() {
  const productos = [
    { nombre: "Camiseta Premium", precio: "$29", descripcion: "Camiseta de algodón 100% orgánico" },
    { nombre: "Jeans Clásicos", precio: "$79", descripcion: "Jeans de corte clásico y comodidad duradera" },
    { nombre: "Chaqueta Deportiva", precio: "$129", descripcion: "Chaqueta ligera perfecta para actividades al aire libre" }
  ];

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Productos > Ropa</h1>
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
