import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/consultas-notas";
import { TablaNotas } from "@/componentes/TablaNotas";
import { BuscadorNotas } from "@/componentes/BuscadorNotas";
import { IconoMas } from "@/componentes/Iconos";

async function ListaNotas({
  searchParams,
}: {
  searchParams: PageProps<"/notas">["searchParams"];
}) {
  const { q } = await searchParams;
  const termino = typeof q === "string" ? q.trim() : "";
  const notas = await obtenerNotas(termino);

  if (termino && notas.length === 0) {
    return (
      <p className="mt-6 text-suave">
        No se encontraron notas para «{termino}».
      </p>
    );
  }

  return (
    <>
      {termino && (
        <p className="mt-4 text-sm text-suave">
          {notas.length} {notas.length === 1 ? "nota" : "notas"}
        </p>
      )}
      <TablaNotas notas={notas} />
    </>
  );
}

export default function NotasPage({ searchParams }: PageProps<"/notas">) {
  return (
    <main className="pagina">
      <h1 className="titulo-pagina">Mis notas</h1>
      <p className="mt-2 text-suave">Busca por título o por contenido.</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Suspense fallback={<div className="h-11 w-full sm:max-w-sm" />}>
          <BuscadorNotas />
        </Suspense>
        <Link href="/notas/nueva" className="boton boton-primario">
          <IconoMas className="size-4" />
          Nueva nota
        </Link>
      </div>

      <Suspense fallback={<p className="mt-6 text-suave">Cargando notas...</p>}>
        <ListaNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}