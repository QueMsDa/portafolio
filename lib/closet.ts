/**
 * Nube privada de Mi Closet (https://mi-closet.vercel.app). Usa tablas propias, closet_*, que no se
 * muestran en el portafolio. Hay una sola cuenta, con clave; aquí solo se guarda su versión cifrada.
 */
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

type Fila = Record<string, unknown>;
type Q = (texto: string, valores?: unknown[]) => Promise<{ rows: Fila[] }>;
type Cuerpo = Record<string, unknown>;

const derivar = promisify(scrypt) as (clave: string, sal: string, largo: number) => Promise<Buffer>;
const ORIGENES = ['https://mi-closet.vercel.app', 'http://localhost:4180'];
/** Tope para que las fotos nunca llenen la base que comparte con el portafolio. */
export const LIMITE = { bytes: 150_000_000, filas: 3000 };

let prueba: { query: Q } | null = null;
let listo = false;
/** Solo para pruebas: usa otra base. */
export function usarBase(b: { query: Q }) { prueba = b; listo = false; }

class Falla extends Error {
  status: number;
  constructor(status: number, codigo: string) { super(codigo); this.status = status; }
}

async function conectar(): Promise<{ q: Q; fin: (e?: Error) => void }> {
  if (prueba) { const b = prueba; return { q: (t, v) => b.query(t, v), fin() {} }; }
  try {
    const { db } = await import('@vercel/postgres');
    const c = await db.connect();
    return { q: (t, v) => c.query(t, v as never[]), fin: e => c.release(e) };
  } catch (e) {
    console.error('[closet]', e);
    throw new Falla(503, 'base_no_responde');
  }
}

const TABLAS = [
  `CREATE TABLE IF NOT EXISTS closet_cuenta (id int PRIMARY KEY CHECK (id = 1), sal text NOT NULL, clave text NOT NULL, fallos int NOT NULL DEFAULT 0, bloqueo timestamptz)`,
  `CREATE TABLE IF NOT EXISTS closet_sesiones (hash text PRIMARY KEY, creada timestamptz NOT NULL DEFAULT now())`,
  `CREATE SEQUENCE IF NOT EXISTS closet_seq`,
  `CREATE TABLE IF NOT EXISTS closet_datos (tipo text NOT NULL, id text NOT NULL, datos jsonb NOT NULL, foto text, en bigint NOT NULL, borrado boolean NOT NULL DEFAULT false, equipo text NOT NULL, seq bigint NOT NULL, PRIMARY KEY (tipo, id))`,
  `CREATE INDEX IF NOT EXISTS closet_datos_seq ON closet_datos (seq)`,
];

/** Transacción exclusiva: dos equipos nunca se pisan. */
async function tx<T>(f: (q: Q) => Promise<T>): Promise<T> {
  const c = await conectar();
  let roto: Error | undefined;
  try {
    await c.q('BEGIN');
    await c.q('SELECT pg_advisory_xact_lock(7340021)');
    if (!listo) for (const t of TABLAS) await c.q(t);
    const r = await f(c.q);
    await c.q('COMMIT');
    listo = true;
    return r;
  } catch (e) {
    await c.q('ROLLBACK').catch(x => { roto = x as Error; });
    throw e;
  } finally { c.fin(roto); }
}

const hash = (t: string) => createHash('sha256').update(t).digest('hex');
const cifrar = async (clave: string, sal: string) => (await derivar(clave, sal, 64)).toString('hex');
const iguales = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
async function nuevaSesion(q: Q) {
  const token = randomBytes(32).toString('base64url');
  await q('INSERT INTO closet_sesiones (hash) VALUES ($1)', [hash(token)]);
  return token;
}

function cabeceras(req: Request): Record<string, string> {
  const o = req.headers.get('origin') ?? '';
  return {
    'Cache-Control': 'no-store', Vary: 'Origin',
    ...(ORIGENES.includes(o) && {
      'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Headers': 'authorization, content-type',
      'Access-Control-Allow-Methods': 'POST', 'Access-Control-Max-Age': '86400',
    }),
  };
}
export const opciones = (req: Request) => new Response(null, { status: 204, headers: cabeceras(req) });

const ruta = (f: (req: Request, b: Cuerpo) => Promise<unknown>) => async (req: Request) => {
  try {
    const b = await req.json().catch(() => null);
    if (!b || typeof b !== 'object') throw new Falla(400, 'datos_invalidos');
    return Response.json(await f(req, b as Cuerpo), { headers: cabeceras(req) });
  } catch (e) {
    if (!(e instanceof Falla)) console.error('[closet]', e);
    const [status, error] = e instanceof Falla ? [e.status, e.message] : [500, 'error'];
    return Response.json({ error }, { status, headers: cabeceras(req) });
  }
};

export const cuenta = ruta(async (req, { accion, clave, cerrar }) => {
  if (accion === 'estado') return { cuenta: await tx(async q => (await q('SELECT 1 FROM closet_cuenta')).rows.length > 0) };
  if (typeof clave !== 'string' || clave.length < 8 || clave.length > 200) throw new Falla(400, 'clave_corta');

  if (accion === 'crear') return tx(async q => {
    if ((await q('SELECT 1 FROM closet_cuenta')).rows.length) throw new Falla(409, 'ya_existe');
    const sal = randomBytes(16).toString('hex');
    await q('INSERT INTO closet_cuenta (id, sal, clave) VALUES (1, $1, $2)', [sal, await cifrar(clave, sal)]);
    return { token: await nuevaSesion(q) };
  });

  if (accion === 'entrar') {
    const r = await tx(async q => {
      const c = (await q('SELECT sal, clave, bloqueo > now() AS bloqueada FROM closet_cuenta')).rows[0];
      if (!c) throw new Falla(404, 'sin_cuenta');
      if (c.bloqueada) throw new Falla(429, 'espera');
      if (iguales(await cifrar(clave, String(c.sal)), String(c.clave))) {
        await q('UPDATE closet_cuenta SET fallos = 0, bloqueo = NULL');
        return { token: await nuevaSesion(q) };
      }
      // Cada 5 fallos se bloquea 10 minutos. No se lanza aquí para que el conteo quede guardado.
      await q(`UPDATE closet_cuenta SET fallos = fallos + 1, bloqueo = CASE WHEN (fallos + 1) % 5 = 0 THEN now() + interval '10 minutes' END`);
      return null;
    });
    if (!r) throw new Falla(401, 'clave_incorrecta');
    return r;
  }
  // Desde un equipo ya conectado, sin la clave anterior: es la salida si se olvida.
  if (accion === 'cambiar') return tx(async q => {
    const token = req.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
    if (!(await q('SELECT 1 FROM closet_sesiones WHERE hash = $1', [hash(token)])).rows.length) throw new Falla(401, 'sin_sesion');
    const sal = randomBytes(16).toString('hex');
    await q('UPDATE closet_cuenta SET sal = $1, clave = $2, fallos = 0, bloqueo = NULL', [sal, await cifrar(clave, sal)]);
    if (cerrar === true) await q('DELETE FROM closet_sesiones WHERE hash <> $1', [hash(token)]);
    return { ok: true };
  });
  throw new Falla(400, 'datos_invalidos');
});

type Cambio = { tipo: string; id: string; en: number; borrado: boolean; datos: object; foto?: string | null };
const corto = (x: unknown): x is string => typeof x === 'string' && x.length > 0 && x.length <= 80;
function valido(x: unknown): x is Cambio {
  const c = x as Partial<Cambio> | null;
  return !!c && (c.tipo === 'items' || c.tipo === 'outfits') && corto(c.id) && Number.isSafeInteger(c.en) && typeof c.borrado === 'boolean' &&
    !!c.datos && typeof c.datos === 'object' && JSON.stringify(c.datos).length < 20_000 &&
    (c.foto == null || (typeof c.foto === 'string' && c.foto.length < 3_000_000 && /^data:image\/(jpeg|png|webp);base64,/.test(c.foto)));
}

/**
 * Avatar (medidas y cara). Va aparte de `cambios` para no confundir a las versiones anteriores de la app. El equipo
 * dice qué versión tiene (`en`) y si tiene cara; recibe la guardada solo cuando le falta algo o la suya es más vieja.
 */
type Perfil = { en: number; cara: boolean; datos?: Record<string, unknown>; foto?: string | null };
function perfilValido(x: unknown): x is Perfil {
  const p = x as Partial<Perfil> | null;
  if (!p || typeof p !== 'object' || !Number.isSafeInteger(p.en) || typeof p.cara !== 'boolean') return false;
  if (p.datos === undefined) return p.foto == null;
  const d = p.datos;
  return !!d && ['alto', 'peso', 'panza'].every(k => Number.isFinite(d[k])) && /^#[0-9a-f]{6}$/i.test(String(d.piel)) && typeof d.dentro === 'boolean' && Object.keys(d).length === 5 &&
    (p.foto == null || (typeof p.foto === 'string' && p.foto.length < 1_500_000 && /^data:image\/(jpeg|png|webp);base64,/.test(p.foto)));
}
async function guardarPerfil(q: Q, p: Perfil, equipo: string) {
  let entro = true;
  // Sin cara no se borra la que ya había: ese equipo solo cambió las medidas.
  if (p.datos) entro = (await q(
    `INSERT INTO closet_datos AS d (tipo, id, datos, foto, en, borrado, equipo, seq) VALUES ('perfil', 'avatar', $1::jsonb, $2, $3, false, $4, nextval('closet_seq'))
     ON CONFLICT (tipo, id) DO UPDATE SET datos = excluded.datos, foto = COALESCE(excluded.foto, d.foto), en = excluded.en, equipo = excluded.equipo, seq = excluded.seq
     WHERE excluded.en > d.en RETURNING 1`, [JSON.stringify(p.datos), p.foto ?? null, p.en, equipo])).rows.length > 0;
  const g = (await q(`SELECT datos, foto, en FROM closet_datos WHERE tipo = 'perfil' AND id = 'avatar'`)).rows[0];
  return g && (!entro || Number(g.en) > p.en || (!p.cara && g.foto)) ? { datos: g.datos, foto: g.foto, en: Number(g.en) } : null;
}

export const sync = ruta(async (req, { equipo, desde, cambios, avatar }) => {
  if (!corto(equipo) || !Number.isSafeInteger(desde) || !Array.isArray(cambios) || cambios.length > 100 || !cambios.every(valido) || (avatar !== undefined && !perfilValido(avatar))) throw new Falla(400, 'datos_invalidos');
  const lista: Cambio[] = cambios;
  return tx(async q => {
    const token = /^Bearer (.+)$/.exec(req.headers.get('authorization') ?? '')?.[1];
    if (!token || !(await q('SELECT 1 FROM closet_sesiones WHERE hash = $1', [hash(token)])).rows.length) throw new Falla(401, 'sin_sesion');

    // Gana el cambio más reciente. Borrar solo marca; la foto se conserva 30 días más por si acaso.
    for (const c of lista) await q(
      `INSERT INTO closet_datos AS d (tipo, id, datos, foto, en, borrado, equipo, seq) VALUES ($1, $2, $3::jsonb, $4, $5, $6, $7, nextval('closet_seq'))
       ON CONFLICT (tipo, id) DO UPDATE SET datos = CASE WHEN excluded.borrado THEN d.datos ELSE excluded.datos END, foto = COALESCE(excluded.foto, d.foto),
         en = excluded.en, borrado = excluded.borrado, equipo = excluded.equipo, seq = excluded.seq WHERE excluded.en >= d.en`,
      [c.tipo, c.id, JSON.stringify(c.datos), c.foto ?? null, c.en, c.borrado, equipo]);
    const perfil = avatar === undefined ? undefined : await guardarPerfil(q, avatar as Perfil, equipo);
    if (lista.some(c => !c.borrado) || (avatar as Perfil | undefined)?.datos) {
      await q('UPDATE closet_datos SET foto = NULL WHERE borrado AND foto IS NOT NULL AND en < $1', [Date.now() - 30 * 86_400_000]);
      const u = (await q('SELECT COALESCE(sum(pg_column_size(foto)), 0) AS bytes, count(*) AS filas FROM closet_datos')).rows[0];
      // Lanzar deshace la transacción: lo nuevo queda en el equipo y lo ya guardado no cambia.
      if (Number(u.bytes) > LIMITE.bytes || Number(u.filas) > LIMITE.filas) throw new Falla(507, 'llena');
    }
    const { rows } = await q(
      `SELECT tipo, id, datos, CASE WHEN borrado THEN NULL ELSE foto END AS foto, en, borrado, seq FROM closet_datos WHERE seq > $1 AND equipo <> $2 AND tipo IN ('items', 'outfits') ORDER BY seq LIMIT 40`, [desde, equipo]);
    // En partes de 1 MB: con datos móviles lentos, una respuesta grande se corta.
    const salen: Fila[] = [];
    let peso = 0;
    for (const r of rows) {
      peso += (typeof r.foto === 'string' ? r.foto.length : 0) + 2000;
      if (salen.length && peso > 1_000_000) break;
      salen.push({ ...r, en: Number(r.en), seq: Number(r.seq) });
    }
    return { cambios: salen, mas: salen.length < rows.length || rows.length === 40, ...(perfil !== undefined && { avatar: perfil }) };
  });
});
