import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const cuerpo: unknown = await req.json().catch(() => null);
    const datos = (cuerpo && typeof cuerpo === 'object' ? cuerpo : {}) as Record<string, unknown>;
    const texto = (k: string) => (typeof datos[k] === 'string' ? datos[k].trim() : '');
    const nombre = texto('nombre'), email = texto('email'), asunto = texto('asunto'), mensaje = texto('mensaje');

    if (!nombre || !email || !asunto || !mensaje) {
      return NextResponse.json({ error: 'Todos los campos son obligatorios.' }, { status: 400 });
    }
    if (nombre.length > 120 || email.length > 254 || asunto.length > 200 || mensaje.length > 5000) {
      return NextResponse.json({ error: 'El mensaje es demasiado largo.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Email inválido.' }, { status: 400 });
    }

    await sql`
      INSERT INTO mensajes (nombre, email, asunto, mensaje)
      VALUES (${nombre}, ${email}, ${asunto}, ${mensaje})
    `;

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Error interno del servidor.' }, { status: 500 });
  }
}
