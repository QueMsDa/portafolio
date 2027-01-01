import type { Metadata } from 'next';
import PhotoGrid from '@/components/PhotoGrid';
import { FOTOS } from '@/lib/fotos';

export const metadata: Metadata = {
  title: 'Actividades extracurriculares',
  description: 'Cultura, investigación y voluntariado de Karsten García Palomino en la Universidad Andina del Cusco, 2024 a 2026.',
};

const INFORME = '/assets/Informe-extracurriculares-Karsten-Garcia.pdf';

const ACTIVIDADES = [
  { area: 'Artísticas y culturales', items: [
    { nombre: 'Noche de Gala Andina, danzarín del bloque Saqsa', org: 'DIRSEU, UAC', fecha: 'mar. – may. 2026', horas: 36 },
    { nombre: 'Desfile por el aniversario de la ciudad del Cusco', org: 'UAC', fecha: 'jun. 2026', horas: 2 },
  ] },
  { area: 'Investigación', items: [
    { nombre: 'Seminario Investigación Científica y Humanística', org: 'Vicerrectorado de Investigación, UAC', fecha: 'mar. 2024', horas: 7 },
    { nombre: 'III Taller de Socialización de Experiencias de Investigación', org: 'Vicerrectorado de Investigación, UAC', fecha: 'mar. 2024', horas: 14 },
    { nombre: 'Seminario Internacional Investigación Científica: Retos y Perspectivas', org: 'Vicerrectorado de Investigación, UAC', fecha: 'may. 2024', horas: 10 },
    { nombre: 'Taller de Estimación de Gases de Efecto Invernadero', org: 'Centro de Estudios Ambientales, UAC', fecha: 'nov. 2024', horas: 3.5 },
    { nombre: 'Taller de Procesamiento de Datos en Estudios Ambientales y SST', org: 'CICA, UAC', fecha: 'dic. 2024', horas: 5 },
  ] },
  { area: 'Difusión y voluntariado', items: [
    { nombre: 'I Foro Nacional por la Semana Mundial del Agua', org: 'UAC, ANA y CRHC Vilcanota-Urubamba', fecha: 'mar. 2025', horas: 5 },
    { nombre: 'III Encuentro de Defensores Universitarios de la Macro Región Sur', org: 'Defensoría Universitaria, UAC', fecha: 'set. 2025', horas: 36 },
    { nombre: 'Voluntariado: caracterización de residuos sólidos y pasa clases', org: 'DIRSEU, UAC', fecha: '2025', horas: 6 },
    { nombre: 'II Foro Nacional de Seguridad Hídrica', org: 'DIRSEU, ANA y CRHC Vilcanota-Urubamba', fecha: 'mar. 2026', horas: 10 },
    { nombre: 'Voluntariado: Ecotrueque UAC 2026', org: 'DIRSEU, UAC', fecha: 'oct. 2026', horas: 10 },
  ] }
];

const TOTAL = ACTIVIDADES.flatMap(a => a.items).reduce((s, i) => s + i.horas, 0);
const CANTIDAD = ACTIVIDADES.flatMap(a => a.items).length;

export default function Extracurriculares() {
  return (
    <>
      <header className="page-hero">
        <p className="page-hero__eyebrow">Universidad Andina del Cusco · 2024 – 2026</p>
        <h1 className="page-hero__title">Actividades extracurriculares</h1>
        <p className="page-hero__lead">
          {CANTIDAD} actividades y {TOTAL} horas en cultura, investigación y voluntariado.
        </p>
        <div className="btn-row btn-row--center">
          <a className="btn btn--primary" href={INFORME} target="_blank" rel="noopener noreferrer">Ver informe completo (PDF)</a>
        </div>
      </header>

      <section className="section">
        <PhotoGrid fotos={[FOTOS.saqsa, FOTOS.ecotrueque, FOTOS.foro, FOTOS.desfile, FOTOS.taller, FOTOS.cica]} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        {ACTIVIDADES.map(a => (
          <div key={a.area} className="act-block">
            <h2 className="act-block__title">{a.area}</h2>
            <ul className="act-list">
              {a.items.map(i => (
                <li key={i.nombre} className="act-item">
                  <div>
                    <p className="act-item__name">{i.nombre}</p>
                    <p className="act-item__org">{i.org}</p>
                  </div>
                  <span className="act-item__date">{i.fecha}</span>
                  <span className="act-item__hours">{i.horas} h</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="act-note">Las horas del desfile y del Ecotrueque son declaradas; las demás cuentan con constancia.</p>
      </section>
    </>
  );
}
