import Link from "next/link";

export default function NotaNoEncontrada() {
  return (
    <main className="pagina">
      <h1 className="titulo-pagina">Nota no encontrada</h1>
      <p className="mt-3 max-w-md text-suave">
        Puede que la nota se haya borrado o que el enlace no sea correcto.
      </p>
      <Link href="/notas" className="boton boton-secundario mt-6">
        Volver a las notas
      </Link>
    </main>
  );
}