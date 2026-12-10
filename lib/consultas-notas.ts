import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/base-de-datos/conexion";
import { notas } from "@/base-de-datos/esquema";

export type Nota = typeof notas.$inferSelect;

export async function obtenerNotas(busqueda?: string): Promise<Nota[]> {
  const condiciones = [eq(notas.archivada, false)];

  if (busqueda) {
    // Escapa \ % _ para buscarlos como texto literal
    const patron = `%${busqueda.replace(/[\\%_]/g, "\\$&")}%`;
    condiciones.push(
      or(ilike(notas.titulo, patron), ilike(notas.contenido, patron))!,
    );
  }

  return db
    .select()
    .from(notas)
    .where(and(...condiciones))
    .orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db.select().from(notas).where(eq(notas.id, id));
  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  latitud: number | null;
  longitud: number | null;
}) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(
  id: number,
  datos: { titulo: string; contenido: string },
) {
  await db.update(notas).set(datos).where(eq(notas.id, id));
}

export async function borrarNota(id: number) {
  await db.delete(notas).where(eq(notas.id, id));
}