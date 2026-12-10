import Link from "next/link";
import { FormularioCrearNota } from "@/componentes/FormularioCrearNota";

export default function NuevaNotaPage() {
  return (
    <main className="pagina">
      <Link href="/notas" className="enlace-volver">
        Volver a las notas
      </Link>
      <h1 className="titulo-pagina">Nueva nota</h1>
      <FormularioCrearNota />
    </main>
  );
}