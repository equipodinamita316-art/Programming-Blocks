# BLOCKWEB

Plataforma educativa en español para aprender HTML, CSS y JavaScript con bloques
estilo Scratch, proyectos publicables y certificado verificable con QR.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- Blockly 13 (75 bloques personalizados)
- Supabase (Postgres + Auth + Storage)
- `qrcode` para el QR del certificado

## Requisitos

- Node.js 22+
- npm 11+
- Un proyecto de Supabase

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # rellena tus claves
npm run dev                  # http://localhost:3000
```

`.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Nunca uses la clave `service_role` en el cliente ni la subas al repo.

## Base de datos

En el SQL Editor de Supabase, en este orden:

1. `supabase/schema.sql` (esquema base; re-ejecutable)
2. `supabase/migrations/20261027_base_solida.sql` (catálogo, RLS, examen,
   reportes, storage por usuario y RPC `issue_cert`)

Sin el paso 2, el progreso en la nube falla porque `lecciones` está vacío y no
se puede emitir el certificado.

El bucket `assets` debe existir y ser público para leer las imágenes de los
proyectos. Las políticas de escritura quedan limitadas a `<uid>/...`.

## Comandos

```bash
npm run dev
npm run build
npm run lint
npm run check:supabase   # tras aplicar la migración
```

## Rutas principales

- `/` landing
- `/login`, `/auth/reset`, `/auth/callback`
- `/dashboard` camino de 30 lecciones
- `/aprender/[curso]/[leccion]` wizard de lección
- `/playground` editor libre
- `/proyectos` proyectos del usuario (nube + caché local)
- `/examen/final` examen de 3 fases
- `/certificado` certificados
- `/verify/[codigo]` verificación pública
- `/p/[slug]` proyecto público (no indexado)
- `/cuenta` perfil, exportación de datos y solicitud de borrado
- `/privacidad`, `/terminos`, `/cookies`, `/contacto`

## Notas

- El login es obligatorio para las rutas de la app; `/`, `/login`, `/verify`,
  `/p` y las páginas legales son públicas.
- El avance y los proyectos se guardan en local **separados por cuenta** y se
  sincronizan con Supabase al entrar. La caché local nunca se mezcla entre
  usuarios; los datos de la versión anterior se importan con confirmación
  explícita.
- Los certificados se emiten solo desde la RPC `issue_cert`, que valida las 30
  lecciones, los 3 Boss y el examen.
- El texto legal es una base de beta y debe revisarse antes del lanzamiento.
