"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { crearNotaAction } from "@/app/notas/acciones-notas";
import { IconoUbicacion } from "@/componentes/Iconos";

export function FormularioCrearNota() {
  const [estado, accion, pendiente] = useActionState(crearNotaAction, {
    error: null,
  });
  const [posicion, setPosicion] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [errorUbicacion, setErrorUbicacion] = useState<string | null>(null);
  const [buscando, setBuscando] = useState(false);

  function obtenerUbicacion() {
    if (!("geolocation" in navigator)) {
      setErrorUbicacion("Tu navegador no permite obtener la ubicación.");
      return;
    }
    setBuscando(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPosicion({ lat: p.coords.latitude, lng: p.coords.longitude });
        setErrorUbicacion(null);
        setBuscando(false);
      },
      (e) => {
        setErrorUbicacion(
          e.code === e.PERMISSION_DENIED
            ? "Permiso de ubicación denegado. Actívalo en el navegador e inténtalo de nuevo."
            : "No se pudo obtener la ubicación. Inténtalo de nuevo.",
        );
        setBuscando(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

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
          placeholder="Ej. Comprar café"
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
          placeholder="Escribe tu nota"
          className="campo font-serif leading-relaxed"
        />
      </div>

      <input type="hidden" name="latitud" value={posicion?.lat ?? ""} />
      <input type="hidden" name="longitud" value={posicion?.lng ?? ""} />

      <div className="rounded-lg border border-linea bg-superficie p-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={obtenerUbicacion}
            disabled={buscando}
            className="boton boton-secundario"
          >
            <IconoUbicacion className="size-4" />
            {buscando
              ? "Buscando ubicación..."
              : posicion
                ? "Actualizar ubicación"
                : "Agregar mi ubicación"}
          </button>
          {posicion && (
            <button
              type="button"
              onClick={() => setPosicion(null)}
              className="enlace-accion"
            >
              Quitar
            </button>
          )}
        </div>
        {posicion ? (
          <p className="mt-3 text-sm text-suave">
            Ubicación agregada: {posicion.lat.toFixed(5)},{" "}
            {posicion.lng.toFixed(5)}
          </p>
        ) : (
          !errorUbicacion && (
            <p className="mt-3 text-sm text-suave">
              Opcional. Guarda el lugar donde escribiste esta nota.
            </p>
          )
        )}
        {errorUbicacion && (
          <p role="alert" className="mt-3 text-sm text-peligro">
            {errorUbicacion}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="boton boton-primario"
        >
          {pendiente ? "Guardando..." : "Guardar nota"}
        </button>
        <Link href="/notas" className="boton boton-secundario">
          Cancelar
        </Link>
      </div>
    </form>
  );
}