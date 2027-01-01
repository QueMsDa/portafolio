import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PhotoGrid from '@/components/PhotoGrid';
import { FOTOS } from '@/lib/fotos';

export const metadata: Metadata = { title: 'Sobre mí' };

const CHIPS = [
  'Ing. Ambiental', 'Sostenibilidad', 'Cambio Climático',
  'Educación ambiental', 'ArcGIS', 'QGIS', 'HEC-HMS', 'HTML/CSS', 'JavaScript', 'React', 'Next.js',
  'Inglés', 'Cusco · Perú',
];

const CURSOS = [
  { href: '/hidrologia',          nombre: 'Hidrología' },
  { href: '/monitoreo-ambiental', nombre: 'Monitoreo Ambiental' },
  { href: '/tecnologias-limpias', nombre: 'Tecnologías Limpias' },
  { href: '/riesgos-ambientales', nombre: 'Riesgos Ambientales' },
  { href: '/topicos-pml',         nombre: 'Tópicos de PML' },
  { href: '/diseno-plantas',      nombre: 'Diseño de Plantas' },
];

const GALERIA = [
  FOTOS.charla, FOTOS.rio, FOTOS.cica, FOTOS.glaciar, FOTOS.laboratorio, FOTOS.saqsa,
  { src: '/assets/topografia-2024.jpg',     alt: 'Karsten en una práctica de topografía',          pie: 'Práctica de topografía, 2024' },
  { src: '/assets/reciclaton-uac-2024.jpg', alt: 'Karsten en una campaña de reciclaje en la UAC', pie: 'Campaña de reciclaje en la UAC, 2024' },
  { src: '/assets/campo-1.jpg',             alt: 'Karsten en trabajo de campo con megáfono',      pie: 'Sensibilización en San Sebastián, 2026' },
];

export default function SobreMi() {
  return (
    <>
      <header className="page-hero">
        <p className="page-hero__eyebrow">Ingeniería Ambiental · UAC</p>
        <h1 className="page-hero__title">Sobre mí</h1>
        <p className="page-hero__lead">Estudiante de Ingeniería Ambiental, desarrollador web y curioso permanente.</p>
      </header>

      <div className="profile-wrap">
        <div>
          <Image
            src="/assets/foto-perfil-2026.jpg"
            alt="Karsten García Palomino"
            width={240} height={240}
            className="profile-photo"
            priority
          />
        </div>
        <div className="profile-bio">
          <p>
            Soy estudiante de Ingeniería Ambiental en la Universidad Andina del Cusco (UAC).
            Mi trabajo se orienta a la gestión de recursos hídricos, el modelamiento hidrológico con HEC-HMS y la
            elaboración de cartografía ambiental con ArcGIS, siempre con foco en la sostenibilidad del territorio andino.
          </p>
          <p>
            Entre agosto y diciembre de 2026 hice mis prácticas preprofesionales en la Municipalidad Distrital de San
            Sebastián, en el Programa Municipal EDUCCA: capacitación en colegios, biohuertos, reciclaje y recuperación de
            puntos críticos de residuos sólidos.
          </p>
          <p>
            Mi proyecto de tesis analiza la ocupación de la faja marginal del río Huatanay en San Sebastián, Cusco, entre
            2004 y 2024, y su relación con los riesgos geológicos e hidrometeorológicos documentados.
          </p>
          <p>
            Paralelamente, me dedico al desarrollo web full-stack: construyo aplicaciones con Next.js, TypeScript y SQL
            que resuelven problemas concretos. Entre mis proyectos figuran una app de dispersión de contaminantes con
            modelado gaussiano en tiempo real, un sistema de análisis de cromatogramas sin IA externa y un closet virtual
            que funciona sin internet y sugiere qué ponerse según el clima.
          </p>
          <p>
            Nací en Perú y vivo en Cusco, pero viví unos años en Argentina y eso me dio una perspectiva doble — técnica y territorial — que llevo a
            cada proyecto. Me interesa la intersección entre ingeniería ambiental y tecnología como palanca de cambio
            en contextos con limitado acceso a herramientas especializadas.
          </p>

          <div className="skill-chips">
            {CHIPS.map(c => <span key={c} className="chip">{c}</span>)}
          </div>

          <hr className="divider" />

          <div className="section-head">
            <p className="section-head__label">Portafolios académicos</p>
            <h2 className="section-head__title" style={{ fontSize: '1.4rem' }}>Cursos del portafolio</h2>
          </div>
          <div className="courses-grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))' }}>
            {CURSOS.map(c => (
              <Link key={c.href} href={c.href} className="course-card">
                <span className="course-card__name">{c.nombre}</span>
              </Link>
            ))}
          </div>

          <hr className="divider" />

          <div className="section-head">
            <p className="section-head__label">Galería</p>
            <h2 className="section-head__title" style={{ fontSize: '1.4rem' }}>En campo, en clase y en la comunidad</h2>
          </div>
          <PhotoGrid fotos={GALERIA} />
        </div>
      </div>
    </>
  );
}
