import Link from "next/link";

export default function BlogLayout({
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
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Sección de Blog</h1>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link 
            href="/blog" 
            style={{ 
              textDecoration: 'none', 
              color: '#0070f3',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          >
            Todos los Artículos
          </Link>
          <Link 
            href="/blog/introduccion-nextjs" 
            style={{ 
              textDecoration: 'none', 
              color: '#0070f3',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          >
            Next.js
          </Link>
          <Link 
            href="/blog/react-server-components" 
            style={{ 
              textDecoration: 'none', 
              color: '#0070f3',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          >
            React
          </Link>
        </nav>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}
