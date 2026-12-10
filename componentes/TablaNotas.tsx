import Link from "next/link";
import type { Nota } from "@/lib/consultas-notas";
import {
  IconoLapiz,
  IconoMas,
  IconoPapelera,
  IconoUbicacion,
} from "@/componentes/Iconos";

function formatearFecha(fecha: Date) {
  return fecha.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Mexico_City",
  });
}

function MarcaUbicacion({ nota }: { nota: Nota }) {
  if (nota.latitud == null || nota.longitud == null) return null;
  return (
    <span title="Esta nota tiene ubicación" className="shrink-0 text-acento">
      <IconoUbicacion className="size-4" />
      <span className="sr-only">Con ubicación</span>
    </span>
  );
}

function Acciones({ id }: { id: number }) {
  return (
    <div className="flex items-center gap-4">
      <Link href={`/notas/${id}/editar`} className="enlace-accion">
        <IconoLapiz className="size-4" />
        Editar
      </Link>
      <Link href={`/notas/${id}/borrar`} className="enlace-accion enlace-peligro">
        <IconoPapelera className="size-4" />
        Borrar
      </Link>
    </div>
  );
}

export function TablaNotas({ notas }: { notas: Nota[] }) {
  if (notas.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-linea bg-superficie px-6 py-12 text-center">
        <p className="font-serif text-xl font-semibold">Aún no tienes notas</p>
        <p className="mt-1 text-suave">Escribe la primera y aparecerá aquí.</p>
        <Link href="/notas/nueva" className="boton boton-primario mt-5">
          <IconoMas className="size-4" />
          Crear nota
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Tarjetas: solo en pantallas pequeñas */}
      <ul className="mt-6 flex flex-col gap-3 md:hidden">
        {notas.map((nota) => (
          <li
            key={nota.id}
            className="break-words rounded-xl border border-linea bg-superficie p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <Link
                href={`/notas/${nota.id}`}
                className="font-serif text-lg font-semibold leading-snug"
              >
                {nota.titulo}
              </Link>
              <span className="mt-1">
                <MarcaUbicacion nota={nota} />
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-suave">{nota.contenido}</p>
            <div className="mt-3 flex items-center justify-between border-t border-linea pt-3">
              <span className="text-sm text-suave">
                {formatearFecha(nota.creadaEn)}
              </span>
              <Acciones id={nota.id} />
            </div>
          </li>
        ))}
      </ul>

      {/* Tabla: desde md en adelante */}
      <div className="mt-6 hidden overflow-hidden rounded-xl border border-linea bg-superficie md:block">
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">Lista de notas</caption>
          <thead className="bg-fondo text-sm text-suave">
            <tr>
              <th scope="col" className="w-1/4 px-4 py-3 font-medium">
                Título
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Contenido
              </th>
              <th scope="col" className="w-32 px-4 py-3 font-medium">
                Fecha
              </th>
              <th scope="col" className="w-44 px-4 py-3 font-medium">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {notas.map((nota) => (
              <tr
                key={nota.id}
                className="border-t border-linea transition-colors hover:bg-acento-suave/50"
              >
                <td className="px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Link
                      href={`/notas/${nota.id}`}
                      className="truncate font-medium hover:text-acento"
                    >
                      {nota.titulo}
                    </Link>
                    <MarcaUbicacion nota={nota} />
                  </div>
                </td>
                <td className="truncate px-4 py-3 text-suave">
                  {nota.contenido}
                </td>
                <td className="px-4 py-3 text-sm text-suave">
                  {formatearFecha(nota.creadaEn)}
                </td>
                <td className="px-4 py-3">
                  <Acciones id={nota.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}