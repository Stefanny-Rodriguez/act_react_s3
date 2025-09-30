import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Página de Inicio</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
        ¡Bienvenido a nuestra aplicación de ejemplo con Next.js 13+ App Router! 
        Aquí podrás explorar diferentes secciones y aprender sobre el sistema de enrutamiento.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Explora nuestras secciones:</h2>
        <Link 
          href="/productos" 
          style={{ 
            textDecoration: 'none', 
            color: '#0070f3',
            padding: '0.5rem',
            border: '1px solid #0070f3',
            borderRadius: '4px',
            display: 'inline-block',
            width: 'fit-content'
          }}
        >
          Ver Productos →
        </Link>
        <Link 
          href="/blog" 
          style={{ 
            textDecoration: 'none', 
            color: '#0070f3',
            padding: '0.5rem',
            border: '1px solid #0070f3',
            borderRadius: '4px',
            display: 'inline-block',
            width: 'fit-content'
          }}
        >
          Leer Blog →
        </Link>
        <Link 
          href="/contacto" 
          style={{ 
            textDecoration: 'none', 
            color: '#0070f3',
            padding: '0.5rem',
            border: '1px solid #0070f3',
            borderRadius: '4px',
            display: 'inline-block',
            width: 'fit-content'
          }}
        >
          Contactar →
        </Link>
        <Link 
          href="/docs" 
          style={{ 
            textDecoration: 'none', 
            color: '#0070f3',
            padding: '0.5rem',
            border: '1px solid #0070f3',
            borderRadius: '4px',
            display: 'inline-block',
            width: 'fit-content'
          }}
        >
          Ver Documentación →
        </Link>
      </div>
    </div>
  );
}
