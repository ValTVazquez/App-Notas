"use client";

import { useActionState } from "react";
import Link from "next/link";
import { editarNotaAction } from "@/app/notas/acciones-notas";

export function FormularioEditarNota({
  nota,
}: {
  nota: { id: number; titulo: string; contenido: string };
}) {
  const [estado, accion, pendiente] = useActionState(
    editarNotaAction.bind(null, nota.id),
    { error: null },
  );

  return (
    <form action={accion} className="mt-6 flex max-w-2xl flex-col gap-5">
      {estado.error && (
        <p
          role="alert"
          className="rounded-lg border border-peligro/40 bg-peligro/10 p-3 text-peligro"
        >
          {estado.error}
        </p>
      )}

      <div>
        <label htmlFor="titulo" className="etiqueta">
          Título
        </label>
        <input
          id="titulo"
          name="titulo"
          required
          maxLength={255}
          defaultValue={nota.titulo}
          className="campo"
        />
      </div>

      <div>
        <label htmlFor="contenido" className="etiqueta">
          Contenido
        </label>
        <textarea
          id="contenido"
          name="contenido"
          required
          rows={7}
          defaultValue={nota.contenido}
          className="campo font-serif leading-relaxed"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="boton boton-primario"
        >
          {pendiente ? "Guardando..." : "Guardar cambios"}
        </button>
        <Link href={`/notas/${nota.id}`} className="boton boton-secundario">
          Cancelar
        </Link>
      </div>
    </form>
  );
}