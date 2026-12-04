-- BLOCKWEB: Sincronizar las 30 lecciones de JS (catálogo total: 75 lecciones)
-- y actualizar issue_cert() acorde a html-20 / css-25 / js-30.

insert into public.lecciones (id, curso_id, orden, titulo, dificultad, xp) values
  ('js-1', 'js', 1, 'Introducción a JavaScript', 'Facil', 25),
  ('js-2', 'js', 2, 'Sintaxis y estructura', 'Facil', 25),
  ('js-3', 'js', 3, 'Variables y constantes', 'Facil', 30),
  ('js-4', 'js', 4, 'Tipos de datos', 'Facil', 35),
  ('js-5', 'js', 5, 'Operadores y Calculadora básica', 'Media', 45),
  ('js-6', 'js', 6, 'Entrada y salida de datos', 'Facil', 35),
  ('js-7', 'js', 7, 'Condicionales (if / else if / else)', 'Media', 40),
  ('js-8', 'js', 8, 'Switch y operador ternario', 'Media', 40),
  ('js-9', 'js', 9, 'Ciclos (for, while y do while)', 'Media', 45),
  ('js-10', 'js', 10, 'Control de ciclos y Juego de Adivinanza', 'Dificil', 55),
  ('js-11', 'js', 11, 'Funciones (parámetros y return)', 'Media', 45),
  ('js-12', 'js', 12, 'Tipos de funciones y Arrow Functions', 'Media', 45),
  ('js-13', 'js', 13, 'Arrays (arreglos e índices)', 'Media', 45),
  ('js-14', 'js', 14, 'Métodos de arrays', 'Media', 50),
  ('js-15', 'js', 15, 'Objetos y Lista de Tareas', 'Dificil', 55),
  ('js-16', 'js', 16, 'Introducción al DOM', 'Media', 45),
  ('js-17', 'js', 17, 'Seleccionar elementos del DOM', 'Media', 45),
  ('js-18', 'js', 18, 'Modificar contenido y atributos', 'Media', 45),
  ('js-19', 'js', 19, 'Modificar estilos y clases', 'Media', 50),
  ('js-20', 'js', 20, 'Crear y eliminar elementos dinámicos', 'Dificil', 60),
  ('js-21', 'js', 21, 'Eventos con addEventListener', 'Media', 50),
  ('js-22', 'js', 22, 'Formularios con JavaScript', 'Media', 50),
  ('js-23', 'js', 23, 'Eventos avanzados (Propagación y Delegación)', 'Dificil', 55),
  ('js-24', 'js', 24, 'Tiempo, fechas y temporizadores', 'Media', 50),
  ('js-25', 'js', 25, 'Almacenamiento local (localStorage)', 'Dificil', 60),
  ('js-26', 'js', 26, 'Scope, Hoisting y Closures', 'Dificil', 55),
  ('js-27', 'js', 27, 'Errores y depuración (try / catch / throw)', 'Media', 50),
  ('js-28', 'js', 28, 'JSON (datos estructurados)', 'Media', 50),
  ('js-29', 'js', 29, 'Programación asíncrona y APIs (async / await / fetch)', 'Dificil', 65),
  ('js-30', 'js', 30, 'Módulos (export/import) y Proyecto Final', 'Boss', 120)
on conflict (id) do update set
  curso_id = excluded.curso_id,
  orden = excluded.orden,
  titulo = excluded.titulo,
  dificultad = excluded.dificultad,
  xp = excluded.xp;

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
  if v_done < 75 then
    raise exception 'Faltan lecciones por completar';
  end if;

  select f1, f2, f3 into v_f1, v_f2, v_f3
  from public.examen_resultados
  where user_id = uid;
  if coalesce(v_f1, 0) < 80 or coalesce(v_f2, 0) < 80 or coalesce(v_f3, 0) < 80 then
    raise exception 'Los 3 quizes de certificación deben estar aprobados';
  end if;

  v_nota := round((v_f1 + v_f2 + v_f3) / 3.0)::int;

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

revoke all on function public.issue_cert() from public, anon;
grant execute on function public.issue_cert() to authenticated, service_role;
