import Link from "next/link";

export default function ProductosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ 
        padding: '1rem', 
        borderBottom: '1px solid #eee',
        marginBottom: '2rem',
        backgroundColor: '#f8f9fa'
      }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Sección de Productos</h1>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link 
            href="/productos" 
            style={{ 
              textDecoration: 'none', 
              color: '#0070f3',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          >
            Todos los Productos
          </Link>
          <Link 
            href="/productos/electronicos" 
            style={{ 
              textDecoration: 'none', 
              color: '#0070f3',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          >
            Electrónicos
          </Link>
          <Link 
            href="/productos/ropa" 
            style={{ 
              textDecoration: 'none', 
              color: '#0070f3',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          >
            Ropa
          </Link>
        </nav>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}
