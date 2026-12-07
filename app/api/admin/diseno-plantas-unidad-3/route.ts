import { NextResponse } from 'next/server';
import { initDB, sql } from '@/lib/db';

const ADMIN_KEY = 'ptar-unidad3-2026';

type Doc = { nombre: string; url: string; disponible: boolean };

type Tema = {
  label: string;
  titulo: string;
  descripcion: string;
  pill: string | null;
  docs: Doc[];
};

const SECCION = {
  slug: 'unidad-3',
  numero: '3',
  titulo: 'Unidad 3',
  subtitulo: 'Tratamiento terciario, desinfección y cierre del proceso',
  bubble_label: 'Unidad 3',
  bubble_title: 'Terciario y Desinfección',
  num_style: null as string | null,
  orden: 3,
};

const LEAD =
  'Pretratamiento, tratamiento primario, secundario (UASB y MBBR), tratamiento terciario y desinfección del efluente.';

const TEMAS: Tema[] = [
  {
    label: 'Descarga',
    titulo: 'Informe final PTAR San Jerónimo',
    descripcion:
      'Documento final del proyecto de diseño de la PTAR San Jerónimo (Cusco): memoria de cálculo, criterios de dimensionamiento, resultados de la simulación y conclusiones de la etapa final del proceso.',
    pill: null,
    docs: [
      {
        nombre: 'Informe Final PTAR San Jerónimo (PDF)',
        url: '/pdf/diseno-plantas-unidad-3-informe-final.pdf',
        disponible: true,
      },
      {
        nombre: 'Modelo de simulación PTAR (JSON)',
        url: '/pdf/diseno-plantas-unidad-3-modelo.json',
        disponible: true,
      },
      {
        nombre: 'Simulación interactiva PTAR (HTML)',
        url: '/pdf/diseno-plantas-unidad-3-simulacion.html',
        disponible: true,
      },
    ],
  },
  {
    label: 'Caso de estudio',
    titulo: 'Propuesta de diseño PTAR Acomayo',
    descripcion:
      'Propuesta de diseño de una planta de tratamiento de aguas residuales para la provincia de Acomayo (Cusco): diagnóstico, selección de tecnologías, tren de tratamiento y evaluación de la etapa final.',
    pill: 'Diseño · Acomayo · Cusco',
    docs: [
      {
        nombre: 'Propuesta PTAR Acomayo (PDF)',
        url: '/pdf/diseno-plantas-unidad-3-propuesta-acomayo.pdf',
        disponible: true,
      },
    ],
  },
  {
    label: 'Resumen',
    titulo: 'Tratamiento terciario',
    descripcion:
      'Etapa de pulido posterior al tratamiento biológico. La filtración retira sólidos suspendidos finos; la adsorción con carbón activado elimina compuestos orgánicos y color; las membranas (micro, ultra y ósmosis inversa) retienen partículas, microorganismos y sales. Se selecciona según la calidad exigida al efluente y la posibilidad de reúso.',
    pill: 'Filtración · Adsorción · Membranas',
    docs: [],
  },
  {
    label: 'Resumen',
    titulo: 'Desinfección del efluente',
    descripcion:
      'Reduce la carga microbiana antes de la descarga o el reúso. La cloración es económica y deja efecto residual, pero genera subproductos; el ozono es un oxidante potente sin residual; la radiación UV inactiva patógenos sin químicos y depende de la turbidez. La dosis y el tiempo de contacto se dimensionan con la calidad del agua y la normativa.',
    pill: 'Cloro · Ozono · UV',
    docs: [],
  },
  {
    label: 'Resumen',
    titulo: 'Calidad del efluente y normativa',
    descripcion:
      'El efluente final debe cumplir los Límites Máximos Permisibles (LMP) para vertimiento y, si se reutiliza, los parámetros del ECA de agua según su categoría. Se controlan DBO5, DQO, sólidos suspendidos, nutrientes, coliformes y, según el caso, metales y compuestos emergentes. El monitoreo y la cadena de custodia garantizan la validez de los resultados.',
    pill: 'LMP · ECA · Reúso',
    docs: [],
  },
  {
    label: 'Cierre',
    titulo: 'Etapa final en la PTAR San Jerónimo',
    descripcion:
      'Integra el tren de tratamiento completo: pretratamiento, tratamiento primario, secundario (UASB/MBBR) y etapa terciaria con desinfección. El cierre del proceso define la calidad del agua tratada, el destino del efluente y el manejo de lodos, asegurando el cumplimiento ambiental y la operación sostenible de la planta.',
    pill: 'Tren completo · Efluente · Lodos',
    docs: [],
  },
];

async function aplicar() {
  await initDB();

  const { rows: cursoRows } = await sql<{ id: number }>`
    SELECT id FROM cursos WHERE slug = 'diseno-plantas'
  `;

  if (!cursoRows.length) {
    return NextResponse.json(
      { ok: false, error: "El curso 'diseno-plantas' no existe en la base de datos." },
      { status: 404 },
    );
  }

  const cursoId = cursoRows[0].id;

  await sql`
    UPDATE cursos SET lead = ${LEAD} WHERE id = ${cursoId}
  `;

  await sql`
    DELETE FROM secciones WHERE curso_id = ${cursoId} AND slug = ${SECCION.slug}
  `;

  const { rows: seccionRows } = await sql<{ id: number }>`
    INSERT INTO secciones (curso_id, slug, numero, titulo, subtitulo, bubble_label, bubble_title, num_style, orden)
    VALUES (${cursoId}, ${SECCION.slug}, ${SECCION.numero}, ${SECCION.titulo}, ${SECCION.subtitulo}, ${SECCION.bubble_label}, ${SECCION.bubble_title}, ${SECCION.num_style}, ${SECCION.orden})
    RETURNING id
  `;

  const seccionId = seccionRows[0].id;

  for (let i = 0; i < TEMAS.length; i++) {
    const tema = TEMAS[i];
    const { rows: temaRows } = await sql<{ id: number }>`
      INSERT INTO temas (seccion_id, label, titulo, descripcion, pill, orden)
      VALUES (${seccionId}, ${tema.label}, ${tema.titulo}, ${tema.descripcion}, ${tema.pill}, ${i + 1})
      RETURNING id
    `;
    const temaId = temaRows[0].id;

    for (let j = 0; j < tema.docs.length; j++) {
      const doc = tema.docs[j];
      await sql`
        INSERT INTO documentos (tema_id, nombre, url, disponible, orden)
        VALUES (${temaId}, ${doc.nombre}, ${doc.url}, ${doc.disponible}, ${j})
      `;
    }
  }

  return NextResponse.json({
    ok: true,
    seccionId,
    temas: TEMAS.length,
    mensaje: 'Unidad 3 de Diseño de Plantas creada/actualizada con sus documentos.',
  });
}

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get('key');
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ ok: false, error: 'No autorizado.' }, { status: 401 });
  }
  return NextResponse.json({ ok: true, ready: true, mensaje: 'Ruta lista. Usa POST para aplicar.' });
}

export async function POST(req: Request) {
  const key = new URL(req.url).searchParams.get('key');
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ ok: false, error: 'No autorizado.' }, { status: 401 });
  }

  try {
    return await aplicar();
  } catch (err) {
    console.error('[diseno-plantas-unidad-3]', err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
