-- BLOCKWEB: Hardening de FK, issue_cert, RLS, Storage y permisos de funciones
-- Ejecutar después de 20261027_base_solida.sql (es re-ejecutable).

-- ============================================================
-- 1. Claves foráneas con ON DELETE CASCADE para permitir borrar usuarios
-- ============================================================
alter table public.progreso_lecciones
  drop constraint if exists progreso_lecciones_user_id_fkey,
  add constraint progreso_lecciones_user_id_fkey
    foreign key (user_id) references public.profiles(id) on delete cascade;

alter table public.proyectos_bloques
  drop constraint if exists proyectos_bloques_user_id_fkey,
  add constraint proyectos_bloques_user_id_fkey
    foreign key (user_id) references public.profiles(id) on delete cascade;

alter table public.certificados
  drop constraint if exists certificados_user_id_fkey,
  add constraint certificados_user_id_fkey
    foreign key (user_id) references public.profiles(id) on delete cascade;

-- ============================================================
-- 2. Índices para claves foráneas sin índice
-- ============================================================
create index if not exists lecciones_curso_idx on public.lecciones (curso_id);
create index if not exists progreso_leccion_idx on public.progreso_lecciones (leccion_id);
create index if not exists reportes_user_idx on public.reportes_proyectos (user_id);

-- ============================================================
-- 3. Bug en issue_cert(): exigir 1 proyecto publicado por cada Boss
-- ============================================================
create or replace function public.issue_cert()
returns table (codigo text, nota int, nombre text)
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  v_done int;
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
  from public.progreso_lecciones
  where user_id = uid and completada = true;
  if v_done < 30 then
    raise exception 'Faltan lecciones por completar';
  end if;

  if not (
    exists (
      select 1 from public.proyectos_bloques
      where user_id = uid and publicado = true and slug_publico like 'html-10-%'
    )
    and exists (
      select 1 from public.proyectos_bloques
      where user_id = uid and publicado = true and slug_publico like 'css-10-%'
    )
    and exists (
      select 1 from public.proyectos_bloques
      where user_id = uid and publicado = true and slug_publico like 'js-10-%'
    )
  ) then
    raise exception 'Faltan los 3 proyectos Boss publicados';
  end if;

  select f1, f2, f3 into v_f1, v_f2, v_f3
  from public.examen_resultados
  where user_id = uid;
  if coalesce(v_f1, 0) < 90 or coalesce(v_f2, 0) < 90 or coalesce(v_f3, 0) < 90 then
    raise exception 'El examen final no está aprobado';
  end if;

  v_nota := round(v_f1 * 0.4 + v_f2 * 0.3 + v_f3 * 0.3)::int;

  select coalesce(
    (select p.nombre from public.profiles p where p.id = uid),
    'Graduado Blockweb'
  ) into v_nombre;

  insert into public.certificados (user_id, codigo_unico, nota)
  values (
    uid,
    'BW-' || to_char(now(), 'YYYY') || '-' ||
      upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)),
    v_nota
  )
  on conflict (user_id) do update set
    nota = greatest(coalesce(public.certificados.nota, 0), excluded.nota)
  returning codigo_unico, public.certificados.nota into v_codigo, v_nota;

  return query select v_codigo, v_nota, v_nombre;
end;
$$;

-- ============================================================
-- 4. Permisos EXECUTE estrictos en funciones SECURITY DEFINER
-- ============================================================
revoke all on function public.issue_cert() from public, anon;
grant execute on function public.issue_cert() to authenticated, service_role;

revoke all on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.handle_new_user() to service_role;

-- ============================================================
-- 5. Políticas RLS limpias (sin duplicados y con initplan (select auth.uid()))
-- ============================================================
drop policy if exists "perfil propio" on public.profiles;
drop policy if exists "perfil inserta propio" on public.profiles;
create policy "perfil propio" on public.profiles
  for all to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "progreso propio" on public.progreso_lecciones;
drop policy if exists "progreso inserta propio" on public.progreso_lecciones;
create policy "progreso propio" on public.progreso_lecciones
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "cert solo dueño" on public.certificados;
create policy "cert solo dueño" on public.certificados
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "examen propio" on public.examen_resultados;
create policy "examen propio" on public.examen_resultados
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "reportes inserta propio" on public.reportes_proyectos;
create policy "reportes inserta propio" on public.reportes_proyectos
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "proyectos legibles segun visibilidad" on public.proyectos_bloques;
create policy "proyectos legibles segun visibilidad" on public.proyectos_bloques
  for select
  using (
    (publicado = true and visibilidad in ('public', 'unlisted'))
    or (select auth.uid()) = user_id
  );

drop policy if exists "proyectos inserta propio" on public.proyectos_bloques;
create policy "proyectos inserta propio" on public.proyectos_bloques
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "proyectos actualiza propio" on public.proyectos_bloques;
create policy "proyectos actualiza propio" on public.proyectos_bloques
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "proyectos borra propio" on public.proyectos_bloques;
create policy "proyectos borra propio" on public.proyectos_bloques
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================
-- 6. Storage: WITH CHECK en UPDATE, TO authenticated y límites del bucket
-- ============================================================
drop policy if exists "assets subida propia" on storage.objects;
create policy "assets subida propia" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "assets actualiza propia" on storage.objects;
create policy "assets actualiza propia" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "assets borra propia" on storage.objects;
create policy "assets borra propia" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/*', 'video/*']
where id = 'assets';
