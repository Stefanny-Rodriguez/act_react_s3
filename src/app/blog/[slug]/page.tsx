import Link from "next/link";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;
  
  // Simulación de datos de artículos
  const articulos = {
    "introduccion-nextjs": {
      titulo: "Introducción a Next.js 13+",
      contenido: "Next.js 13+ introduce el nuevo App Router que revoluciona la forma en que construimos aplicaciones React. Con características como Server Components, layouts anidados y rutas dinámicas, Next.js se ha convertido en la herramienta definitiva para el desarrollo web moderno.",
      fecha: "15 de Enero, 2024",
      autor: "Equipo de Desarrollo"
    },
    "react-server-components": {
      titulo: "React Server Components",
      contenido: "Los Server Components permiten ejecutar componentes React en el servidor, reduciendo el tamaño del bundle del cliente y mejorando el rendimiento. Aprende cómo implementar esta tecnología revolucionaria en tus proyectos Next.js.",
      fecha: "10 de Enero, 2024",
      autor: "Equipo de Desarrollo"
    },
    "app-router-guia": {
      titulo: "Guía Completa del App Router",
      contenido: "El App Router de Next.js 13+ ofrece un sistema de enrutamiento basado en archivos más intuitivo y potente. Desde rutas básicas hasta layouts anidados y rutas dinámicas, esta guía te llevará paso a paso por todas las características.",
      fecha: "5 de Enero, 2024",
      autor: "Equipo de Desarrollo"
    }
  };

  const articulo = articulos[slug as keyof typeof articulos] || {
    titulo: "Artículo no encontrado",
    contenido: "El artículo solicitado no existe o ha sido movido.",
    fecha: "N/A",
    autor: "N/A"
  };

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        Artículo: {articulo.titulo}
      </h1>
      
      <div style={{ 
        marginBottom: '1rem',
        padding: '1rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '4px',
        border: '1px solid #e9ecef'
      }}>
        <p style={{ margin: '0 0 0.5rem 0', color: '#666' }}>
          <strong>Fecha:</strong> {articulo.fecha}
        </p>
        <p style={{ margin: '0', color: '#666' }}>
          <strong>Autor:</strong> {articulo.autor}
        </p>
      </div>

      <div style={{ 
        padding: '2rem', 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        backgroundColor: '#fff',
        marginBottom: '2rem',
        lineHeight: '1.6'
      }}>
        <p style={{ margin: '0', fontSize: '1.1rem' }}>{articulo.contenido}</p>
      </div>

      <Link 
        href="/blog"
        style={{
          textDecoration: 'none',
          color: '#0070f3',
          padding: '0.5rem 1rem',
          border: '1px solid #0070f3',
          borderRadius: '4px',
          display: 'inline-block'
        }}
      >
        ← Volver a la lista de artículos
      </Link>
    </div>
  );
}
