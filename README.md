# Notas App

App de notas hecha con Next.js 16, TypeScript, Tailwind CSS, PostgreSQL y Drizzle ORM. Permite crear, ver, editar, borrar y buscar notas, guardar la ubicación de cada nota y se puede instalar como PWA.

## Requisitos

Node.js LTS, Docker Desktop y Git.

## Cómo ejecutarla

1. Instalar dependencias:

        npm install

2. Crear la base de datos (el puerto 15432 evita puertos reservados por Windows):

        docker run --name notas-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=notas -p 15432:5432 -v notas-data:/var/lib/postgresql/data -d postgres:17

3. Copiar `.env.example` a `.env`.

4. Crear la tabla y los datos de ejemplo (el seed se ejecuta una sola vez):

        npx drizzle-kit push
        npx tsx base-de-datos/datos-iniciales.ts

5. Iniciar la app y abrir http://localhost:3000

        npm run dev

## Estructura

- `app/`: páginas y acciones del servidor
- `componentes/`: piezas de la interfaz
- `base-de-datos/`: conexión, esquema y datos iniciales
- `lib/consultas-notas.ts`: consultas a la base de datos