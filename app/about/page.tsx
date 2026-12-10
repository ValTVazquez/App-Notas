const datos = [
  {
    termino: "Qué puedes hacer",
    detalle: "Crear, ver, editar, borrar y buscar notas.",
  },
  {
    termino: "Ubicación",
    detalle:
      "Cada nota puede guardar el lugar donde la escribiste, con un solo botón.",
  },
  {
    termino: "En tu celular",
    detalle: "Se puede instalar como aplicación desde el navegador.",
  },
  {
    termino: "Con qué está hecha",
    detalle: "Next.js, TypeScript, Tailwind CSS, PostgreSQL y Drizzle ORM.",
  },
];

export default function AboutPage() {
  return (
    <main className="pagina">
      <h1 className="titulo-pagina">Acerca de Notas</h1>
      <p className="mt-3 max-w-xl text-lg text-suave">
        Proyecto de la materia Tecnologías de Dispositivos Móviles.
      </p>

      <dl className="mt-8 divide-y divide-linea overflow-hidden rounded-xl border border-linea bg-superficie">
        {datos.map((d) => (
          <div
            key={d.termino}
            className="grid gap-1 px-5 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"
          >
            <dt className="font-medium">{d.termino}</dt>
            <dd className="text-suave">{d.detalle}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}