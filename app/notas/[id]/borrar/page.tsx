import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/consultas-notas";
import { borrarNotaAction } from "@/app/notas/acciones-notas";
import { IconoPapelera } from "@/componentes/Iconos";

async function Contenido({
  params,
}: {
  params: PageProps<"/notas/[id]/borrar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  return (
    <div className="max-w-lg break-words rounded-xl border border-linea bg-superficie p-6">
      <h1 className="font-serif text-2xl font-semibold tracking-tight">
        ¿Borrar «{nota.titulo}»?
      </h1>
      <p className="mt-2 text-suave">
        La nota se eliminará de forma definitiva. Esta acción no se puede
        deshacer.
      </p>
      <form
        action={borrarNotaAction.bind(null, nota.id)}
        className="mt-6 flex flex-wrap gap-3"
      >
        <button type="submit" className="boton boton-peligro">
          <IconoPapelera className="size-4" />
          Sí, borrar nota
        </button>
        <Link href={`/notas/${nota.id}`} className="boton boton-secundario">
          Cancelar
        </Link>
      </form>
    </div>
  );
}

export default function BorrarNotaPage({
  params,
}: PageProps<"/notas/[id]/borrar">) {
  return (
    <main className="pagina">
      <Suspense fallback={<p className="text-suave">Cargando...</p>}>
        <Contenido params={params} />
      </Suspense>
    </main>
  );
}