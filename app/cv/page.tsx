import type { Metadata } from 'next';
import PhotoGrid from '@/components/PhotoGrid';
import { FOTOS } from '@/lib/fotos';
import Lightbox, { type LbItem } from '@/components/Lightbox';

export const metadata: Metadata = { title: 'Curriculum Vitae' };

const P = '/assets/certificados';

const CERTS_PRACTICAS: LbItem[] = [
  { src: `${P}/Practicas preprofesionales EDUCCA - Municipalidad de San Sebastian 2026.pdf`, title: 'Prácticas preprofesionales — EDUCCA San Sebastián (360 h, 2026)', type: 'pdf' },
  { src: `${P}/Constancia de practicas EDUCCA - Municipalidad de San Sebastian 2026.pdf`, title: 'Constancia de prácticas con funciones — EDUCCA San Sebastián (2026)', type: 'pdf' },
  { src: `${P}/Reconocimiento Promotor Ambiental Juvenil - Municipalidad de San Sebastian 2026.pdf`, title: 'Reconocimiento — Promotor Ambiental Juvenil, Municipalidad de San Sebastián (2026)', type: 'pdf' },
  { src: `${P}/Reconocimiento Centro Federado Ingenieria Ambiental 2024 - UAC.pdf`, title: 'Reconocimiento UAC — Director de Defensa, Reclamos e Innovaciones, Centro Federado de Ingeniería Ambiental (2024)', type: 'pdf' },
  { src: `${P}/Mencion honrosa concurso Sion 2026.pdf`, title: 'Mención honrosa en equipo — Concurso de Diseño Arquitectónico Centro Sion (2026)', type: 'pdf' },
];

const CERTS_UAC: LbItem[] = [
  { src: `${P}/II Foro Nacional de Seguridad Hidrica 2026 - UAC.pdf`, title: 'II Foro Nacional de Seguridad Hídrica (10 h, 2026)', type: 'pdf' },
  { src: `${P}/GARCIA PALOMINO KARSTEN GUILLERMO.pdf`,                                       title: 'Taller Estimación de Gases de Efecto Invernadero (3.5 h, 2024)',                    type: 'pdf' },
  { src: `${P}/GARCIA PALOMINO KARSTEN GUILLERMO (1).pdf`,                                   title: 'Seminario Investigación Científica y Humanística (7 h, 2024)',                                 type: 'pdf' },
  { src: `${P}/GARCIA PALOMINO , KARSTEN GUILLERMO (1).pdf`,                                 title: 'I Foro Nacional por la Semana Mundial del Agua (5 h, 2025)',                                 type: 'pdf' },
  { src: `${P}/022200142i[R][R].pdf`,                                                         title: 'Constancia — Cód. 022200142i',                        type: 'pdf' },
  { src: `${P}/Certif.- III Encuentro defensores univ (1148)-1070-022200142I-KARSTEN GUILLERMO GARCIA PALOMINO.pdf`, title: 'III Encuentro de Defensores Universitarios (36 h, 2025)', type: 'pdf' },
  { src: `${P}/Certif.- Metod. procesamiento datos (60)-26.pdf`,                             title: 'Taller Metodologías para el Procesamiento de Datos (5 h, 2024)',           type: 'pdf' },
  { src: `${P}/Certif.- Sem. Int. Invest. Cientif. RyP (466)-235.pdf`,                      title: 'Seminario Internacional Investigación Científica (10 h, 2024)',                type: 'pdf' },
  { src: `${P}/Certif.- Socialización exp invest (599)-276.pdf`,                             title: 'III Taller Socialización de Experiencias de Investigación (14 h, 2024)',  type: 'pdf' },
];

const CERTS_ORACLE: LbItem[] = [
  { src: `${P}/Karsten Guillermo Garcia Palomino - Curso Lógica de programación_ sumérgete en la programación con JavaScript - Alura (1).pdf`, title: 'Lógica de Programación — Alura/Oracle ONE', type: 'pdf' },
  { src: `${P}/Karsten Guillermo Garcia Palomino - Curso HTML y CSS_ ambientes de desarrollo, estructura de archivos y tags - Alura.pdf`,       title: 'HTML y CSS: ambientes de desarrollo — Alura', type: 'pdf' },
  { src: `${P}/Karsten Guillermo Garcia Palomino - Curso HTML y CSS_ Clases, Posicionamiento y Flexbox - Alura.pdf`,                           title: 'HTML y CSS: clases y posicionamiento — Alura', type: 'pdf' },
  { src: `${P}/Karsten Guillermo Garcia Palomino - Curso HTML y CSS_ header, footer y variables CSS - Alura.pdf`,                              title: 'HTML y CSS: cabecera, footer y variables CSS — Alura', type: 'pdf' },
  { src: `${P}/Karsten Guillermo Garcia Palomino - Curso Lógica de programación_ explorar funciones y listas - Alura.pdf`,                     title: 'JavaScript: funciones y listas — Alura', type: 'pdf' },
  { src: `${P}/certificado de git.pdf`,                                                        title: 'Git y GitHub — Alura', type: 'pdf' },
  { src: `${P}/Karsten Guillermo Garcia Palomino - Programa -.pdf`,                           title: 'Formación Front End — Oracle ONE (307 h)', type: 'pdf' },
  { src: `${P}/certificado de amigo secreto.pdf`,                                              title: 'JavaScript: Amigo Secreto — Alura', type: 'pdf' },
  { src: `${P}/Alura - Modelado de datos con Python.pdf`, title: 'Formación Modelado de datos con Python — Oracle ONE (40 h)', type: 'pdf' },
  { src: `${P}/Alura - Principiante en programacion.pdf`, title: 'Formación Principiante en programación — Oracle ONE (70 h)', type: 'pdf' },
  { src: `${P}/Alura - Logica de programacion con JavaScript.pdf`, title: 'Formación Lógica de programación con JavaScript — Alura (24 h)', type: 'pdf' },
  { src: `${P}/Alura - Emprendimiento y agilidad.pdf`, title: 'Formación Emprendimiento, agilidad y protagonismo profesional — Oracle ONE (33 h)', type: 'pdf' },
  { src: `${P}/Alura - Desarrollo personal.pdf`, title: 'Formación Desarrollo personal — Oracle ONE (35 h)', type: 'pdf' },
];

const EVIDENCIAS: LbItem[] = [
  { src: `${P}/pruebas de formacion/revit 0.jpeg`,                                              title: 'Modelado BIM — Revit (1)', type: 'img' },
  { src: `${P}/pruebas de formacion/revit.jpeg`,                                                title: 'Modelado BIM — Revit (2)', type: 'img' },
  { src: `${P}/pruebas de formacion/visita a planta santa ana purificación de agua sedacusco.jpeg`, title: 'Visita SEDACUSCO — Planta Santa Ana', type: 'img' },
  { src: `${P}/pruebas de formacion/visita a planta sedacusco.jpeg`,                            title: 'Visita SEDACUSCO (2)', type: 'img' },
  { src: `${P}/pruebas de formacion/OPERACIONES Y PROCESOS UNITARIOS II poster.pdf`,            title: 'Póster Científico — Investigación Formativa', type: 'pdf' },
];

const FORMACION = [
  { titulo: 'Universidad Andina del Cusco (UAC)', grado: 'Ingeniería Ambiental', periodo: '2022 — presente', nota: 'Cusco, Perú' },
  { titulo: 'Universidad de Buenos Aires (UBA)', grado: 'Psicología', periodo: '2019 — 2020', nota: 'Buenos Aires, Argentina' },
  { titulo: 'Universidad Nacional de Lomas de Zamora (UNLZ)', grado: 'Administración de Empresas', periodo: '2018 — 2019', nota: 'Buenos Aires, Argentina' },
];

const EXPERIENCIA = [
  { titulo: 'Practicante preprofesional (Servicio Social Universitario)', org: 'Municipalidad Distrital de San Sebastián — Gerencia de Gestión del Medio Ambiente, Programa Municipal EDUCCA', periodo: 'ago. 2026 — dic. 2026', desc: 'Capacitación a Promotores Ambientales Escolares, brigadieres y docentes. Implementación de biohuertos y jardines verticales. Sensibilización y acopio de aceite vegetal usado, RAEE y aserrín. Recuperación de puntos críticos de residuos sólidos y ejecución del Ecocine Ambiental.' },
  { titulo: 'Desarrollador Web Full-Stack', org: 'Proyectos personales', periodo: '2023 — presente', desc: 'Diseño y desarrollo de aplicaciones web con Next.js, TypeScript, Vercel Postgres y Vercel Blob.' },
  { titulo: 'Trabajo independiente', org: 'Planos de plantaciones y tienda en línea', periodo: '2024 — presente', desc: 'Elaboración en QGIS de planos de plantaciones para sus dueños, que los presentaban a SERFOR. Gestión de una tienda en línea propia.' },
  { titulo: 'Bartender', org: 'Hostelería — Cusco', periodo: '2022 — 2024', desc: 'Servicio en bares de la ciudad del Cusco. Trabajo en equipo en entornos de alta demanda.' },
  { titulo: 'Masajista Terapéutico', org: 'Autoempleo — Argentina', periodo: '2021 — 2022', desc: 'Atención personalizada a clientes. Técnicas de masaje terapéutico y deportivo.' },
];

const COMPETENCIAS = [
  { titulo: 'Herramientas SIG', items: 'ArcGIS, QGIS, análisis espacial, cartografía temática' },
  { titulo: 'Modelamiento Ambiental', items: 'HEC-HMS, modelado hidrológico, dispersión gaussiana' },
  { titulo: 'Educación Ambiental', items: 'Talleres escolares, campañas de sensibilización, gestión de residuos sólidos' },
  { titulo: 'Desarrollo Web', items: 'Next.js, React, TypeScript, SQL, Vercel, Git' },
  { titulo: 'Idiomas', items: 'Español (nativo) · Inglés (básico) · Francés (básico)' },
];

export default function CV() {
  return (
    <>
      <header className="page-hero">
        <p className="page-hero__eyebrow">Karsten García Palomino · Ing. Ambiental · UAC</p>
        <h1 className="page-hero__title">Curriculum Vitae</h1>
      </header>

      <div className="cv-wrap">
        {/* Header */}
        <div className="cv-header">
          <h2 className="cv-name">Karsten García Palomino</h2>
          <p className="cv-contact">
            <a href="mailto:karstenpalomino@gmail.com">karstenpalomino@gmail.com</a>
            {' · '}
            <a href="https://github.com/QueMsDa" target="_blank" rel="noopener noreferrer">GitHub</a>
            {' · '}
            <a href="https://www.linkedin.com/in/karsten-guillermo2000" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            {' · '}
            <a href="https://www.twitch.tv/karstengp" target="_blank" rel="noopener noreferrer">Twitch</a>
          </p>
        </div>

        {/* Data row */}
        <div className="data-row" style={{ borderRadius: 8, marginBottom: '2rem' }}>
          <div className="data-row__inner">
            {[
              { value: String(CERTS_UAC.length + CERTS_ORACLE.length), label: 'Certificaciones' },
              { value: '307h', label: 'Oracle ONE' },
              { value: '3', label: 'Universidades' },
              { value: 'ARG·PER', label: 'Países' },
              { value: 'ES·EN', label: 'Idiomas' },
            ].map(s => (
              <div key={s.label} className="data-row__stat">
                <div className="data-row__value">{s.value}</div>
                <div className="data-row__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Perfil profesional */}
        <div className="cv-section">
          <h3 className="cv-section__title">Perfil profesional</h3>
          <p style={{ color: 'var(--quill)', lineHeight: 1.7 }}>
            Estudiante de Ingeniería Ambiental con énfasis en gestión de recursos hídricos, modelamiento con
            HEC-HMS y cartografía ambiental con ArcGIS y QGIS. Con experiencia práctica en educación ambiental y
            gestión de residuos sólidos en el Programa Municipal EDUCCA de San Sebastián. Desarrollador web full-stack con experiencia en Next.js,
            TypeScript y bases de datos SQL. Capacidad para integrar análisis ambiental con herramientas digitales
            para la toma de decisiones sostenibles. Español nativo, inglés y francés básicos, con experiencia de trabajo en
            Argentina y Perú.
          </p>
        </div>

        {/* Formación */}
        <div className="cv-section">
          <h3 className="cv-section__title">Formación académica</h3>
          {FORMACION.map(f => (
            <div key={f.titulo} className="cv-item">
              <div className="cv-item__title">{f.titulo}</div>
              <div className="cv-item__sub">{f.grado}</div>
              <div className="cv-item__date">{f.periodo} · {f.nota}</div>
            </div>
          ))}
        </div>

        {/* Experiencia */}
        <div className="cv-section">
          <h3 className="cv-section__title">Experiencia</h3>
          {EXPERIENCIA.map(e => (
            <div key={e.titulo} className="cv-item">
              <div className="cv-item__title">{e.titulo}</div>
              <div className="cv-item__sub">{e.org} · {e.periodo}</div>
              <div className="cv-item__sub" style={{ marginTop: '.25rem' }}>{e.desc}</div>
            </div>
          ))}
        </div>

        {/* Actividades extracurriculares */}
        <div className="cv-section">
          <h3 className="cv-section__title">Actividades extracurriculares</h3>
          <p style={{ color: 'var(--quill)', marginBottom: '1rem' }}>
            Danza, seminarios, foros y voluntariado en la UAC entre 2024 y 2026.{' '}
            <a href="/extracurriculares">Ver detalle e informe</a>
          </p>
          <PhotoGrid fotos={[FOTOS.saqsa, FOTOS.ecotrueque, FOTOS.foro]} />
        </div>

        {/* Prácticas y reconocimientos */}
        <div className="cv-section">
          <h3 className="cv-section__title">Prácticas y reconocimientos</h3>
          <div style={{ marginBottom: '1.25rem' }}>
            <PhotoGrid fotos={[FOTOS.charla, FOTOS.aceite, FOTOS.oficina]} />
          </div>
          <Lightbox items={CERTS_PRACTICAS} />
        </div>

        {/* Certificaciones UAC */}
        <div className="cv-section">
          <h3 className="cv-section__title">Certificaciones — UAC</h3>
          <Lightbox items={CERTS_UAC} />
        </div>

        {/* Certificaciones Oracle ONE */}
        <div className="cv-section">
          <h3 className="cv-section__title">Certificaciones — Alura / Oracle ONE</h3>
          <Lightbox items={CERTS_ORACLE} />
        </div>

        {/* Evidencias */}
        <div className="cv-section">
          <h3 className="cv-section__title">Evidencias académicas</h3>
          <Lightbox items={EVIDENCIAS} />
        </div>

        {/* Competencias */}
        <div className="cv-section">
          <h3 className="cv-section__title">Competencias</h3>
          <div className="skills-grid">
            {COMPETENCIAS.map(g => (
              <div key={g.titulo}>
                <div className="skills-group__title">{g.titulo}</div>
                <div className="skills-group__items">{g.items}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
