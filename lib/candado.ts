/**
 * Candado contra borrados: las publicaciones antiguas en Vercel siguen teniendo rutas que vacían la
 * base. Este disparador rechaza DELETE y TRUNCATE en el contenido del portafolio, venga de donde venga.
 * No cambia ni una fila. Para quitarlo a propósito: DROP FUNCTION impedir_borrado() CASCADE;
 */
type Consulta = (texto: string) => Promise<{ rows: Record<string, unknown>[] }>;

export const TABLAS = ['proyectos', 'cursos', 'secciones', 'temas', 'documentos'];

const CONTAR = `
  SELECT count(*)::int AS n FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid
  WHERE t.tgname = 'candado_borrado' AND t.tgenabled <> 'D' AND pg_table_is_visible(c.oid)`;

const FUNCION = `
  CREATE OR REPLACE FUNCTION impedir_borrado() RETURNS trigger LANGUAGE plpgsql AS $$
  BEGIN
    RAISE EXCEPTION 'Borrado bloqueado en %', TG_TABLE_NAME;
  END $$`;

const DISPARADORES = `
  DO $$
  DECLARE t text;
  BEGIN
    PERFORM pg_advisory_xact_lock(7340022);
    FOREACH t IN ARRAY ARRAY['${TABLAS.join("','")}'] LOOP
      IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'candado_borrado' AND tgrelid = to_regclass(t)) THEN
        EXECUTE format('CREATE TRIGGER candado_borrado BEFORE DELETE OR TRUNCATE ON %I FOR EACH STATEMENT EXECUTE FUNCTION impedir_borrado()', t);
      END IF;
    END LOOP;
  END $$`;

/** Devuelve cuántas tablas quedaron protegidas. */
export async function ponerCandado(q: Consulta): Promise<number> {
  const contar = async () => Number((await q(CONTAR)).rows[0].n);
  if ((await contar()) >= TABLAS.length) return TABLAS.length;
  await q(FUNCION);
  await q(DISPARADORES);
  return contar();
}
