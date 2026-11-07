-- BLOCKWEB — Base sólida v2.1 (Fases 1 y 2)
-- Ejecutar en el SQL Editor del proyecto de Supabase.
-- Es re-ejecutable: no borra datos de usuarios.

-- ============================================================
-- 1. Catálogo mínimo de cursos/lecciones
--    (progreso_lecciones.leccion_id tiene FK a lecciones.id)
-- ============================================================
insert into cursos (id, slug, titulo, descripcion) values
  ('html', 'html', 'HTML', 'Estructura'),
  ('css', 'css', 'CSS', 'Estilo'),
  ('js', 'js', 'JavaScript', 'Lógica')
on conflict (id) do update set
  slug = excluded.slug,
  titulo = excluded.titulo,
  descripcion = excluded.descripcion;

insert into lecciones (id, curso_id, orden, titulo, dificultad, xp) values
  ('html-1', 'html', 1, 'Tu primer bloque: títulos', 'Facil', 50),
  ('html-2', 'html', 2, 'Textos, enlaces e imágenes', 'Facil', 50),
  ('html-3', 'html', 3, 'Listas, tablas y formularios base', 'Media', 80),
  ('html-4', 'html', 4, 'Estructura semántica pro', 'Media', 80),
  ('html-5', 'html', 5, 'Multimedia: tu videoteca', 'Media', 80),
  ('html-6', 'html', 6, 'Formularios que validan', 'Media', 80),
  ('html-7', 'html', 7, 'Tablas y accesibilidad', 'Media', 80),
  ('html-8', 'html', 8, 'Enlaces internos y navegación', 'Dificil', 120),
  ('html-9', 'html', 9, 'Tu página de contacto', 'Dificil', 120),
  ('html-10', 'html', 10, 'BOSS: Tarjeta personal publicable', 'Boss', 200),
  ('css-1', 'css', 1, 'Tu primer color', 'Facil', 50),
  ('css-2', 'css', 2, 'Fuentes y tamaños', 'Facil', 50),
  ('css-3', 'css', 3, 'Cajas, bordes y sombras', 'Media', 80),
  ('css-4', 'css', 4, 'Selectores y clases', 'Media', 80),
  ('css-5', 'css', 5, 'Flexbox: ordena tu mundo', 'Media', 80),
  ('css-6', 'css', 6, 'Grid: galerías', 'Dificil', 120),
  ('css-7', 'css', 7, 'Responsive sin miedo', 'Dificil', 120),
  ('css-8', 'css', 8, 'Animaciones y transiciones', 'Dificil', 120),
  ('css-9', 'css', 9, 'Variables y modo oscuro', 'Dificil', 120),
  ('css-10', 'css', 10, 'BOSS: Inventario con estilo', 'Boss', 200),
  ('js-1', 'js', 1, 'Tu primera variable', 'Facil', 50),
  ('js-2', 'js', 2, 'Cambiar texto con JS', 'Facil', 50),
  ('js-3', 'js', 3, 'Clicks y botones', 'Media', 80),
  ('js-4', 'js', 4, 'Condicionales', 'Media', 80),
  ('js-5', 'js', 5, 'Listas y bucles', 'Media', 80),
  ('js-6', 'js', 6, 'Guardar en el navegador', 'Dificil', 120),
  ('js-7', 'js', 7, 'Formularios y validación', 'Dificil', 120),
  ('js-8', 'js', 8, 'Objetos y personajes', 'Media', 80),
  ('js-9', 'js', 9, 'Debugging como detective', 'Dificil', 120),
  ('js-10', 'js', 10, 'BOSS: Mini-juego publicable', 'Boss', 200)
on conflict (id) do update set
  curso_id = excluded.curso_id,
  orden = excluded.orden,
  titulo = excluded.titulo,
  dificultad = excluded.dificultad,
  xp = excluded.xp;

-- Lectura pública del catálogo; escritura solo desde SQL/service role.
alter table cursos enable row level security;
alter table lecciones enable row level security;
drop policy if exists "cursos lectura publica" on cursos;
drop policy if exists "lecciones lectura publica" on lecciones;
create policy "cursos lectura publica" on cursos for select using (true);
create policy "lecciones lectura publica" on lecciones for select using (true);

-- ============================================================
-- 2. Columnas nuevas
-- ============================================================
alter table profiles add column if not exists terminos_aceptados_at timestamptz;

alter table proyectos_bloques add column if not exists visibilidad text not null default 'unlisted';
alter table proyectos_bloques add column if not exists updated_at timestamptz default now();

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'proyectos_bloques'::regclass
      and conname = 'proyectos_bloques_visibilidad_check'
  ) then
    alter table proyectos_bloques
      add constraint proyectos_bloques_visibilidad_check
      check (visibilidad in ('public', 'unlisted', 'private'));
  end if;
end $$;

-- ============================================================
-- 3. Resultados del examen y reportes de proyectos
-- ============================================================
create table if not exists examen_resultados (
  user_id uuid primary key references profiles(id) on delete cascade,
  f1 int check (f1 between 0 and 100),
  f2 int check (f2 between 0 and 100),
  f3 int check (f3 between 0 and 100),
  nota int check (nota between 0 and 100),
  updated_at timestamptz default now()
);

create table if not exists reportes_proyectos (
  id uuid primary key default gen_random_uuid(),
  proyecto_id uuid references proyectos_bloques(id) on delete cascade,
  user_id uuid references profiles(id) on delete set null,
  motivo text not null,
  detalle text,
  resuelto bool default false,
  created_at timestamptz default now()
);

create index if not exists progreso_user_idx on progreso_lecciones (user_id);
create index if not exists proyectos_user_idx on proyectos_bloques (user_id);
create index if not exists reportes_proyecto_idx on reportes_proyectos (proyecto_id);

-- Un certificado por usuario (la RPC lo actualiza si repite examen).
delete from certificados
where id in (
  select id from (
    select id, row_number() over (
      partition by user_id order by created_at desc, id desc
    ) as rn
    from certificados
  ) t
  where rn > 1
);
create unique index if not exists certificados_user_unique on certificados (user_id);

alter table examen_resultados enable row level security;
alter table reportes_proyectos enable row level security;

drop policy if exists "examen propio" on examen_resultados;
create policy "examen propio" on examen_resultados
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "reportes inserta propio" on reportes_proyectos;
create policy "reportes inserta propio" on reportes_proyectos
  for insert with check (auth.uid() = user_id);

-- ============================================================
-- 4. Proyectos: visibilidad + update/delete propios
-- ============================================================
drop policy if exists "proyectos públicos legibles" on proyectos_bloques;
drop policy if exists "proyectos legibles segun visibilidad" on proyectos_bloques;
create policy "proyectos legibles segun visibilidad" on proyectos_bloques
  for select using (
    (publicado = true and visibilidad in ('public', 'unlisted'))
    or auth.uid() = user_id
  );

drop policy if exists "proyectos inserta propio" on proyectos_bloques;
create policy "proyectos inserta propio" on proyectos_bloques
  for insert with check (auth.uid() = user_id);

drop policy if exists "proyectos actualiza propio" on proyectos_bloques;
create policy "proyectos actualiza propio" on proyectos_bloques
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "proyectos borra propio" on proyectos_bloques;
create policy "proyectos borra propio" on proyectos_bloques
  for delete using (auth.uid() = user_id);

-- ============================================================
-- 5. Storage: cada usuario en su carpeta <uid>/
-- ============================================================
drop policy if exists "assets subida propia" on storage.objects;
drop policy if exists "assets borra propia" on storage.objects;
drop policy if exists "assets actualiza propia" on storage.objects;

create policy "assets subida propia" on storage.objects
  for insert with check (
    bucket_id = 'assets'
    and auth.role() = 'authenticated'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "assets actualiza propia" on storage.objects
  for update using (
    bucket_id = 'assets'
    and auth.role() = 'authenticated'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "assets borra propia" on storage.objects
  for delete using (
    bucket_id = 'assets'
    and auth.role() = 'authenticated'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ============================================================
-- 6. Certificados: solo la RPC puede emitirlos
-- ============================================================
drop policy if exists "cert inserta propio" on certificados;

create or replace function issue_cert()
returns table (codigo text, nota int, nombre text)
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_done int;
  v_boss int;
  v_f1 int;
  v_f2 int;
  v_f3 int;
  v_nota int;
  v_nombre text;
  v_codigo text;
begin
  if uid is null then
    raise exception 'Debes iniciar sesión';
  end if;

  select count(*) into v_done
  from progreso_lecciones
  where user_id = uid and completada = true;
  if v_done < 30 then
    raise exception 'Faltan lecciones por completar';
  end if;

  select count(*) into v_boss
  from proyectos_bloques
  where user_id = uid
    and publicado = true
    and (
      slug_publico like 'html-10-%'
      or slug_publico like 'css-10-%'
      or slug_publico like 'js-10-%'
    );
  if v_boss < 3 then
    raise exception 'Faltan los 3 proyectos Boss publicados';
  end if;

  select f1, f2, f3 into v_f1, v_f2, v_f3
  from examen_resultados
  where user_id = uid;
  if coalesce(v_f1, 0) < 90 or coalesce(v_f2, 0) < 90 or coalesce(v_f3, 0) < 90 then
    raise exception 'El examen final no está aprobado';
  end if;

  v_nota := round(v_f1 * 0.4 + v_f2 * 0.3 + v_f3 * 0.3)::int;

  select coalesce(
    (select nombre from profiles where id = uid),
    'Graduado Blockweb'
  ) into v_nombre;

  insert into certificados (user_id, codigo_unico, nota)
  values (
    uid,
    'BW-' || to_char(now(), 'YYYY') || '-' ||
      upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)),
    v_nota
  )
  on conflict (user_id) do update set
    nota = greatest(coalesce(certificados.nota, 0), excluded.nota)
  returning codigo_unico, nota into v_codigo, v_nota;

  return query select v_codigo, v_nota, v_nombre;
end;
$$;

revoke all on function issue_cert() from public;
grant execute on function issue_cert() to authenticated;

-- ============================================================
-- 7. Perfil: guardar aceptación legal
-- ============================================================
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into profiles (id, nombre, avatar, terminos_aceptados_at)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'nombre',
      new.raw_user_meta_data->>'full_name',
      split_part(new.email, '@', 1)
    ),
    new.raw_user_meta_data->>'avatar_url',
    case
      when new.raw_user_meta_data->>'terminos' = 'true' then now()
      else null
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
