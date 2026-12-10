import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/consultas-notas";
import { FormularioEditarNota } from "@/componentes/FormularioEditarNota";

async function Contenido({
  params,
}: {
  params: PageProps<"/notas/[id]/editar">["params"];
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  return (
    <>
      <Link href={`/notas/${nota.id}`} className="enlace-volver">
        Volver a la nota
      </Link>
      <h1 className="titulo-pagina">Editar nota</h1>
      <FormularioEditarNota
        key={nota.id}
        nota={{ id: nota.id, titulo: nota.titulo, contenido: nota.contenido }}
      />
    </>
  );
}

export default function EditarNotaPage({
  params,
}: PageProps<"/notas/[id]/editar">) {
  return (
    <main className="pagina">
      <Suspense fallback={<p className="text-suave">Cargando...</p>}>
        <Contenido params={params} />
      </Suspense>
    </main>
  );
}