"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/notas", texto: "Notas" },
  { href: "/about", texto: "Acerca de" },
];

export function BarraNavegacion() {
  const ruta = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-linea bg-fondo/85 backdrop-blur">
      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 md:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-serif text-xl font-semibold tracking-tight"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="text-acento"
          >
            <rect x="3" y="2" width="18" height="20" rx="4" fill="currentColor" />
            <path
              d="M8 8h8M8 12h8M8 16h5"
              fill="none"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="stroke-sobre-acento"
            />
          </svg>
          Notas
        </Link>

        <ul className="flex items-center gap-1">
          {enlaces.map(({ href, texto }) => {
            const activo = href === "/" ? ruta === "/" : ruta.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={activo ? "page" : undefined}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    activo
                      ? "bg-acento-suave text-acento"
                      : "text-suave hover:text-tinta"
                  }`}
                >
                  {texto}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}