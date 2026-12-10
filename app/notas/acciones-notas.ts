"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  actualizarNota,
  borrarNota,
  crearNota,
} from "@/lib/consultas-notas";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

const esquemaNotaConUbicacion = esquemaNota.extend({
  latitud: z.number().min(-90).max(90).nullable(),
  longitud: z.number().min(-180).max(180).nullable(),
});

type EstadoFormulario = { error: string | null };

function aNumero(valor: FormDataEntryValue | null): number | null {
  if (typeof valor !== "string" || valor.trim() === "") return null;
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : null;
}

export async function crearNotaAction(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = esquemaNotaConUbicacion.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
    latitud: aNumero(formData.get("latitud")),
    longitud: aNumero(formData.get("longitud")),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  await crearNota(resultado.data);
  revalidatePath("/notas");
  redirect("/notas");
}

export async function editarNotaAction(
  id: number,
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  if (!Number.isInteger(id)) throw new Error("ID inválido");

  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  await actualizarNota(id, resultado.data);
  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(id: number) {
  if (!Number.isInteger(id)) throw new Error("ID inválido");

  await borrarNota(id);
  revalidatePath("/notas");
  redirect("/notas");
}