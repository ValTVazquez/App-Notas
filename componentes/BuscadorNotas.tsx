"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { IconoLupa } from "@/componentes/Iconos";

export function BuscadorNotas() {
  const router = useRouter();
  const pathname = usePathname();
  const parametros = useSearchParams();
  const [texto, setTexto] = useState(parametros.get("q") ?? "");

  useEffect(() => {
    const temporizador = setTimeout(() => {
      const limpio = texto.trim();
      if ((parametros.get("q") ?? "") === limpio) return;

      const nuevos = new URLSearchParams(parametros.toString());
      if (limpio) nuevos.set("q", limpio);
      else nuevos.delete("q");

      const consulta = nuevos.toString();
      // replace: no llena el historial con cada letra
      router.replace(consulta ? `${pathname}?${consulta}` : pathname);
    }, 300); // debounce de 300 ms

    return () => clearTimeout(temporizador);
  }, [texto, pathname, router, parametros]);

  return (
    <div className="relative w-full sm:max-w-sm">
      <IconoLupa className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-suave" />
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscar notas"
        aria-label="Buscar notas"
        className="campo pl-9"
      />
    </div>
  );
}