import Link from "next/link";

interface DocsPageProps {
  params: {
    slug: string[];
  };
}

export default function DocsPage({ params }: DocsPageProps) {
  const { slug } = params;
  
  // Si no hay slug, mostrar página principal de docs
  if (!slug || slug.length === 0) {
    return (
      <div>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Documentación</h1>
        <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
          Bienvenido a nuestra documentación. Aquí encontrarás guías detalladas sobre todos nuestros productos y servicios.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link 
            href="/docs/guia/instalacion"
            style={{
              textDecoration: 'none',
              color: '#333',
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#0070f3' }}>Guía de Instalación</h3>
            <p style={{ margin: '0', color: '#666' }}>Aprende cómo instalar y configurar nuestros productos</p>
          </Link>
          
          <Link 
            href="/docs/api/componentes"
            style={{
              textDecoration: 'none',
              color: '#333',
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#0070f3' }}>API de Componentes</h3>
            <p style={{ margin: '0', color: '#666' }}>Documentación completa de nuestra API de componentes</p>
          </Link>
        </div>
      </div>
    );
  }

  // Crear breadcrumbs
  const breadcrumbs = ['Docs', ...slug];
  const breadcrumbString = breadcrumbs.join(' > ');

  // Contenido basado en la ruta
  const getContent = (segments: string[]) => {
    const path = segments.join('/');
    
    switch (path) {
      case 'guia/instalacion':
        return {
          titulo: 'Guía de Instalación',
          contenido: 'Esta guía te ayudará a instalar y configurar nuestros productos paso a paso. Sigue las instrucciones cuidadosamente para obtener los mejores resultados.',
          secciones: [
            'Requisitos del sistema',
            'Descarga e instalación',
            'Configuración inicial',
            'Verificación de la instalación'
          ]
        };
      case 'api/componentes':
        return {
          titulo: 'API de Componentes',
          contenido: 'Nuestra API de componentes te permite integrar fácilmente nuestras funcionalidades en tu aplicación. Aquí encontrarás toda la documentación necesaria.',
          secciones: [
            'Componentes básicos',
            'Props y configuración',
            'Eventos y callbacks',
            'Ejemplos de uso'
          ]
        };
      default:
        return {
          titulo: `Sección: ${segments[segments.length - 1]}`,
          contenido: `Esta es la documentación para la sección ${segments.join(' > ')}. Aquí encontrarás información detallada sobre este tema.`,
          secciones: [
            'Introducción',
            'Conceptos básicos',
            'Ejemplos prácticos',
            'Referencias adicionales'
          ]
        };
    }
  };

  const content = getContent(slug);

  return (
    <div>
      <div style={{ 
        marginBottom: '1rem',
        padding: '0.5rem 1rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '4px',
        border: '1px solid #e9ecef'
      }}>
        <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>
          {breadcrumbString}
        </p>
      </div>

      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        Documentación: {content.titulo}
      </h1>
      
      <div style={{ 
        padding: '2rem', 
        border: '1px solid #ddd', 
        borderRadius: '8px',
        backgroundColor: '#fff',
        marginBottom: '2rem',
        lineHeight: '1.6'
      }}>
        <p style={{ margin: '0 0 1.5rem 0', fontSize: '1.1rem' }}>{content.contenido}</p>
        
        <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Secciones incluidas:</h3>
        <ul style={{ paddingLeft: '1.5rem' }}>
          {content.secciones.map((seccion, index) => (
            <li key={index} style={{ marginBottom: '0.5rem' }}>{seccion}</li>
          ))}
        </ul>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link 
          href="/docs"
          style={{
            textDecoration: 'none',
            color: '#0070f3',
            padding: '0.5rem 1rem',
            border: '1px solid #0070f3',
            borderRadius: '4px',
            display: 'inline-block'
          }}
        >
          ← Volver a Documentación
        </Link>
        
        <Link 
          href="/"
          style={{
            textDecoration: 'none',
            color: '#666',
            padding: '0.5rem 1rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            display: 'inline-block'
          }}
        >
          Ir al Inicio
        </Link>
      </div>
    </div>
  );
}
