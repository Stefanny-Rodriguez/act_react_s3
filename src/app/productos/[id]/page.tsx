import Link from "next/link";

interface ProductoPageProps {
  params: {
    id: string;
  };
}

export default function ProductoPage({ params }: ProductoPageProps) {
  const { id } = params;
  
  // Simulación de datos de productos
  const productos = {
    "1": {
      nombre: "Laptop",
      descripcion: "Laptop de alta gama para trabajo y entretenimiento",
      precio: "$1299",
      especificaciones: "Intel i7, 16GB RAM, 512GB SSD, Pantalla 15.6\""
    },
    "2": {
      nombre: "Smartphone",
      descripcion: "Smartphone con las últimas tecnologías",
      precio: "$699",
      especificaciones: "Pantalla 6.1\", 128GB almacenamiento, Cámara 48MP"
    },
    "3": {
      nombre: "Tablet",
      descripcion: "Tablet perfecta para lectura y productividad",
      precio: "$399",
      especificaciones: "Pantalla 10.9\", 64GB almacenamiento, Wi-Fi + Cellular"
    }
  };

  const producto = productos[id as keyof typeof productos] || {
    nombre: "Producto no encontrado",
    descripcion: "El producto solicitado no existe",
    precio: "N/A",
    especificaciones: "N/A"
  };

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        Producto: {producto.nombre}
      </h1>
      
      <div style={{ 
        padding: '2rem', 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        backgroundColor: '#fff',
        marginBottom: '2rem'
      }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Información del Producto</h2>
        <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{producto.descripcion}</p>
        <p style={{ marginBottom: '1rem', color: '#0070f3', fontWeight: 'bold', fontSize: '1.2rem' }}>
          Precio: {producto.precio}
        </p>
        <p style={{ marginBottom: '0', color: '#666' }}>
          <strong>Especificaciones:</strong> {producto.especificaciones}
        </p>
      </div>

      <Link 
        href="/productos"
        style={{
          textDecoration: 'none',
          color: '#0070f3',
          padding: '0.5rem 1rem',
          border: '1px solid #0070f3',
          borderRadius: '4px',
          display: 'inline-block'
        }}
      >
        ← Volver a la lista de productos
      </Link>
    </div>
  );
}
