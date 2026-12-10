import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/consultas-notas";
import { IconoMas } from "@/componentes/Iconos";

async function NotasRecientes() {
  const todas = await obtenerNotas();
  const recientes = todas.slice(-3).reverse();

  if (recientes.length === 0) {
    return (
      <p className="mt-4 text-suave">
        Aún no tienes notas. Crea la primera y la verás aquí.
      </p>
    );
  }

  return (
    <ul className="mt-4 divide-y divide-linea overflow-hidden rounded-xl border border-linea bg-superficie">
      {recientes.map((nota) => (
        <li key={nota.id}>
          <Link
            href={`/notas/${nota.id}`}
            className="block px-4 py-3 transition-colors hover:bg-acento-suave"
          >
            <span className="block font-medium">{nota.titulo}</span>
            <span className="mt-0.5 block truncate text-sm text-suave">
              {nota.contenido}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="pagina">
      <section className="max-w-2xl">
        <h1 className="titulo-pagina text-4xl md:text-5xl">
          Guarda tus notas y encuéntralas al instante
        </h1>
        <p className="mt-4 text-lg text-suave">
          Crea, edita y busca notas desde tu computadora o tu celular. Cada
          nota puede guardar el lugar donde la escribiste.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/notas/nueva" className="boton boton-primario">
            <IconoMas className="size-4" />
            Nueva nota
          </Link>
          <Link href="/notas" className="boton boton-secundario">
            Ver todas las notas
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-semibold tracking-tight">
          Notas recientes
        </h2>
        <Suspense fallback={<p className="mt-4 text-suave">Cargando notas...</p>}>
          <NotasRecientes />
        </Suspense>
      </section>
    </main>
  );
}