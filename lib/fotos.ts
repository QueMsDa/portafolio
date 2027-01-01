import type { Foto } from '@/components/PhotoGrid';

const F = '/assets/fotos';

export const FOTOS = {
  charla:      { src: `${F}/charla-colegio-2026.jpg`,  alt: 'Karsten dando una charla ambiental junto a una pantalla', pie: 'Charla ambiental en un colegio · EDUCCA, 2026' },
  aceite:      { src: `${F}/aceite-usado-2026.jpg`,    alt: 'Karsten durante el acopio de aceite vegetal usado',       pie: 'Acopio de aceite vegetal usado · EDUCCA, 2026' },
  oficina:     { src: `${F}/oficina-educca-2026.jpg`,  alt: 'Karsten trabajando con una laptop en la oficina',         pie: 'Trabajo de oficina en la Municipalidad de San Sebastián, 2026' },
  humedal:     { src: `${F}/humedal-2026.jpg`,         alt: 'Karsten con bata y mascarilla frente a un humedal',       pie: 'Salida de campo al humedal Lucre-Huacarpay, 2026' },
  glaciar:     { src: `${F}/glaciar-2024.jpg`,         alt: 'Karsten con casco frente a un glaciar',                   pie: 'Salida de campo a un glaciar, 2024' },
  rio:         { src: `${F}/rio.jpg`,                  alt: 'Karsten con casco y chaleco a orillas de un río',         pie: 'Trabajo de campo a orillas del río' },
  laboratorio: { src: `${F}/laboratorio-2026.jpg`,     alt: 'Karsten con bata en un laboratorio',                      pie: 'Práctica de laboratorio, 2026' },
  cica:        { src: `${F}/exposicion-cica-2026.jpg`, alt: 'Karsten exponiendo ante una clase',                       pie: 'Presentación del Círculo de Investigaciones en Calidad Ambiental (CICA), 2026' },
  ecotrueque:  { src: `${F}/ecotrueque-2026.jpg`,      alt: 'Karsten y una compañera con chalecos de la DIRSEU',       pie: 'Voluntariado en el Ecotrueque UAC · octubre de 2026' },
  saqsa:       { src: `${F}/saqsa-2026.jpg`,           alt: 'Karsten con traje de Saqsa',                              pie: 'Noche de Gala Andina, bloque Saqsa · mayo de 2026' },
  desfile:     { src: `${F}/desfile-2026.jpg`,         alt: 'Karsten y compañeros con ponchos en la Plaza de Armas',   pie: 'Desfile por el aniversario del Cusco · junio de 2026' },
  foro:        { src: `${F}/foro-hidrico-2026.jpg`,    alt: 'Auditorio del II Foro Nacional de Seguridad Hídrica',     pie: 'II Foro Nacional de Seguridad Hídrica · marzo de 2026' },
  taller:      { src: `${F}/taller-gei-2024.jpg`,      alt: 'Karsten con una laptop durante un taller',                pie: 'Taller de estimación de gases de efecto invernadero · noviembre de 2024' },
} satisfies Record<string, Foto>;

export const FOTO_CURSO: Record<string, Foto> = {
  'hidrologia': FOTOS.rio,
  'monitoreo-ambiental': FOTOS.humedal,
  'diseno-plantas': FOTOS.laboratorio,
};
