import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/consultas-notas";
import { IconoLapiz, IconoPapelera, IconoUbicacion } from "@/componentes/Iconos";

async function Detalle({
  params,
}: {
  params: PageProps<"/notas/[id]">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  const fecha = nota.creadaEn.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Mexico_City",
  });

  return (
    <>
      <h1 className="titulo-pagina">{nota.titulo}</h1>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-suave">
        <span>Creada el {fecha}</span>
        {nota.latitud != null && nota.longitud != null && (
          <a
            className="inline-flex items-center gap-1.5 font-medium text-acento hover:underline"
            target="_blank"
            rel="noreferrer"
            href={`https://www.google.com/maps?q=${nota.latitud},${nota.longitud}`}
          >
            <IconoUbicacion className="size-4" />
            Ver ubicación en el mapa
          </a>
        )}
      </div>

      <article className="hoja mt-6">{nota.contenido}</article>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/notas/${nota.id}/editar`}
          className="boton boton-secundario"
        >
          <IconoLapiz className="size-4" />
          Editar
        </Link>
        <Link
          href={`/notas/${nota.id}/borrar`}
          className="boton boton-secundario text-peligro"
        >
          <IconoPapelera className="size-4" />
          Borrar
        </Link>
      </div>
    </>
  );
}

export default function NotaPage({ params }: PageProps<"/notas/[id]">) {
  return (
    <main className="pagina break-words">
      <Link href="/notas" className="enlace-volver">
        Volver a las notas
      </Link>
      <Suspense fallback={<p className="text-suave">Cargando nota...</p>}>
        <Detalle params={params} />
      </Suspense>
    </main>
  );
}