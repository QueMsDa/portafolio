import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PhotoGrid from '@/components/PhotoGrid';
import { FOTOS } from '@/lib/fotos';
import { PROYECTOS } from '@/lib/seed-data';

export const metadata: Metadata = { title: { absolute: 'Karsten García Palomino — Ingeniería Ambiental y desarrollo web' } };

const DESTACADOS = PROYECTOS.filter(p => [3, 5, 6].includes(p.numero));

const CURSOS = [
  { slug: 'hidrologia',          nombre: 'Hidrología',                desc: 'Ciclo hidrológico, cuencas, HEC-HMS, Ley 29338' },
  { slug: 'tecnologias-limpias', nombre: 'Tecnologías Limpias',        desc: 'PML, ACV, diagramas ISO 10628, balance de materia' },
  { slug: 'monitoreo-ambiental', nombre: 'Monitoreo Ambiental',        desc: 'Agua, aire, ruido y suelo — protocolos nacionales' },
  { slug: 'riesgos-ambientales', nombre: 'Riesgos Ambientales',        desc: 'Identificación, evaluación y planes de manejo' },
  { slug: 'topicos-pml',         nombre: 'Tópicos de PML',             desc: 'Principios, herramientas e implementación de PML' },
  { slug: 'diseno-plantas',      nombre: 'Diseño de Plantas',          desc: 'Tratamiento secundario, UASB, MBBR, terciario y desinfección' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-home">
        <div className="hero-home__text">
          <p className="hero-home__eyebrow">Ingeniería Ambiental · Cusco, Perú</p>
          <h1 className="hero-home__name">Karsten García Palomino</h1>
          <p className="hero-home__role">Estudiante de Ingeniería Ambiental y desarrollador web</p>
          <p className="hero-home__lead">
            Trabajo en gestión de recursos hídricos, cartografía y educación ambiental, y construyo
            aplicaciones web para analizar y mostrar datos ambientales.
          </p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/cv">Ver currículum</Link>
            <Link className="btn" href="/proyectos">Proyectos</Link>
            <Link className="btn" href="/contacto">Contacto</Link>
          </div>
          <p className="hero-home__links">
            <a href="https://github.com/QueMsDa" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/karsten-guillermo2000" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.twitch.tv/karstengp" target="_blank" rel="noopener noreferrer">Twitch</a>
          </p>
        </div>
        <Image
          src="/assets/foto-perfil-2026.jpg"
          alt="Foto de Karsten García Palomino"
          width={220} height={220}
          className="hero-home__photo"
          priority
        />
      </section>

      {/* Stats */}
      <div className="data-row">
        <div className="data-row__inner">
          {[
            { value: '360 h', label: 'Prácticas en EDUCCA' },
            { value: '12', label: 'Actividades extracurriculares' },
            { value: '7', label: 'Aplicaciones' },
            { value: 'GIS', label: 'ArcGIS · QGIS · HEC-HMS' },
          ].map(s => (
            <div key={s.label} className="data-row__stat">
              <div className="data-row__value">{s.value}</div>
              <div className="data-row__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Campo */}
      <section className="section">
        <div className="section-head">
          <p className="section-head__label">Experiencia</p>
          <h2 className="section-head__title">En campo y con la comunidad</h2>
        </div>
        <PhotoGrid fotos={[FOTOS.charla, FOTOS.glaciar, FOTOS.aceite, FOTOS.humedal, FOTOS.ecotrueque, FOTOS.oficina]} />
        <p className="section-more"><Link href="/extracurriculares">Ver actividades extracurriculares →</Link></p>
      </section>

      {/* Proyectos */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="section-head__label">Desarrollo</p>
          <h2 className="section-head__title">Proyectos destacados</h2>
        </div>
        <div className="card-grid">
          {DESTACADOS.map(p => (
            <article key={p.numero} className="card">
              <p className="card-lbl">{p.tech_label.split(' · ').slice(1).join(' · ')}</p>
              <h3 className="card__title">{p.titulo}</h3>
              <p className="card__desc">{p.descripcion.split('. ')[0].replace(/\.$/, '')}.</p>
              <div className="card__links">
                {p.url_vercel && <a className="card__link" href={p.url_vercel} target="_blank" rel="noopener noreferrer">Ver app</a>}
                {p.url_github && <a className="card__link" href={p.url_github} target="_blank" rel="noopener noreferrer">Código</a>}
              </div>
            </article>
          ))}
        </div>
        <p className="section-more"><Link href="/proyectos">Ver todos los proyectos →</Link></p>
      </section>

      {/* Cursos */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="section-head__label">Portafolios</p>
          <h2 className="section-head__title">Cursos del portafolio</h2>
        </div>
        <div className="courses-grid">
          {CURSOS.map(c => (
            <Link key={c.slug} href={`/${c.slug}`} className="course-card">
              <span className="course-card__name">{c.nombre}</span>
              <span className="course-card__desc">{c.desc}</span>
            </Link>
          ))}
        </div>
      </section>

    </>
  );
}
