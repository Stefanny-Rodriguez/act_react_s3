import Link from "next/link";

export default function Blog() {
  const articulos = [
    { 
      slug: "introduccion-nextjs", 
      titulo: "Introducción a Next.js 13+", 
      resumen: "Aprende los conceptos básicos del nuevo App Router de Next.js" 
    },
    { 
      slug: "react-server-components", 
      titulo: "React Server Components", 
      resumen: "Descubre cómo funcionan los Server Components en Next.js" 
    },
    { 
      slug: "app-router-guia", 
      titulo: "Guía Completa del App Router", 
      resumen: "Todo lo que necesitas saber sobre el sistema de enrutamiento" 
    }
  ];

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Blog</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
        Mantente actualizado con las últimas tendencias en desarrollo web y Next.js.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {articulos.map((articulo) => (
          <Link
            key={articulo.slug}
            href={`/blog/${articulo.slug}`}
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
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#0070f3' }}>{articulo.titulo}</h3>
            <p style={{ margin: '0', color: '#666' }}>{articulo.resumen}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
