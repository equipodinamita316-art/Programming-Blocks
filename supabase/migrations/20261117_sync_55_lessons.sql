-- BLOCKWEB: Sincronizar catálogo de 55 lecciones (20 HTML + 25 CSS + 10 JS)
-- y actualizar issue_cert() acorde a html-20 / css-25 / js-10.

insert into public.lecciones (id, curso_id, orden, titulo, dificultad, xp) values
  ('html-1', 'html', 1, 'Introducción a HTML', 'Facil', 50),
  ('html-2', 'html', 2, 'Anatomía de un documento HTML', 'Facil', 60),
  ('html-3', 'html', 3, 'Etiquetas, elementos y atributos', 'Facil', 60),
  ('html-4', 'html', 4, 'Encabezados, párrafos y comentarios', 'Boss', 120),
  ('html-5', 'html', 5, 'Formato de texto', 'Facil', 70),
  ('html-6', 'html', 6, 'Enlaces y navegación', 'Facil', 70),
  ('html-7', 'html', 7, 'Imágenes en HTML', 'Media', 80),
  ('html-8', 'html', 8, 'Listas en HTML', 'Boss', 120),
  ('html-9', 'html', 9, 'Multimedia en HTML', 'Media', 80),
  ('html-10', 'html', 10, 'Contenedores HTML: div y span', 'Media', 80),
  ('html-11', 'html', 11, 'HTML semántico', 'Media', 90),
  ('html-12', 'html', 12, 'Elementos semánticos adicionales', 'Boss', 120),
  ('html-13', 'html', 13, 'Tablas HTML', 'Boss', 120),
  ('html-14', 'html', 14, 'Introducción a los formularios', 'Media', 90),
  ('html-15', 'html', 15, 'Campos de entrada (input y label)', 'Media', 90),
  ('html-16', 'html', 16, 'Controles de formularios', 'Dificil', 100),
  ('html-17', 'html', 17, 'Validaciones HTML', 'Boss', 140),
  ('html-18', 'html', 18, 'Metadatos y configuración del documento', 'Dificil', 110),
  ('html-19', 'html', 19, 'Accesibilidad y buenas prácticas HTML', 'Dificil', 120),
  ('html-20', 'html', 20, 'Proyecto Final: Sitio Web Completo HTML', 'Boss', 250),
  ('css-1', 'css', 1, 'Introducción a CSS', 'Facil', 25),
  ('css-2', 'css', 2, 'Sintaxis y estructura de CSS', 'Facil', 25),
  ('css-3', 'css', 3, 'Formas de aplicar CSS', 'Facil', 25),
  ('css-4', 'css', 4, 'Selectores CSS y combinadores', 'Media', 35),
  ('css-5', 'css', 5, 'Cascada, herencia y especificidad', 'Media', 40),
  ('css-6', 'css', 6, 'Colores y transparencias en CSS', 'Facil', 35),
  ('css-7', 'css', 7, 'Tipografía y formato de texto', 'Facil', 35),
  ('css-8', 'css', 8, 'Fondos en CSS', 'Media', 40),
  ('css-9', 'css', 9, 'Bordes, esquinas y sombras', 'Media', 40),
  ('css-10', 'css', 10, 'Unidades de medida en CSS', 'Media', 45),
  ('css-11', 'css', 11, 'Modelo de cajas (Box Model)', 'Media', 45),
  ('css-12', 'css', 12, 'Dimensiones y tamaños', 'Media', 45),
  ('css-13', 'css', 13, 'Propiedad Display', 'Media', 45),
  ('css-14', 'css', 14, 'Posicionamiento en CSS', 'Media', 50),
  ('css-15', 'css', 15, 'Overflow, visibilidad y superposición', 'Media', 50),
  ('css-16', 'css', 16, 'Flexbox', 'Media', 50),
  ('css-17', 'css', 17, 'CSS Grid', 'Dificil', 55),
  ('css-18', 'css', 18, 'Responsive Design y Media Queries', 'Dificil', 55),
  ('css-19', 'css', 19, 'Imágenes y elementos adaptables', 'Media', 45),
  ('css-20', 'css', 20, 'Pseudoclases y pseudoelementos', 'Dificil', 55),
  ('css-21', 'css', 21, 'Transiciones CSS', 'Media', 50),
  ('css-22', 'css', 22, 'Transformaciones CSS', 'Media', 50),
  ('css-23', 'css', 23, 'Animaciones CSS (@keyframes)', 'Dificil', 55),
  ('css-24', 'css', 24, 'Variables, funciones y buenas prácticas', 'Dificil', 55),
  ('css-25', 'css', 25, 'Proyecto Final: Interfaz Web Completa', 'Boss', 120),
  ('js-1', 'js', 1, 'Variables y tu primer botón vivo', 'Facil', 50),
  ('js-2', 'js', 2, 'Condicionales y eventos mágicos', 'Media', 80),
  ('js-3', 'js', 3, 'Funciones que construyen', 'Media', 80),
  ('js-4', 'js', 4, 'Arrays y bucles: inventario vivo', 'Media', 80),
  ('js-5', 'js', 5, 'Formularios que validan con JS', 'Dificil', 120),
  ('js-6', 'js', 6, 'Guarda tu récord para siempre', 'Dificil', 120),
  ('js-7', 'js', 7, 'Fetch: datos reales de internet', 'Dificil', 120),
  ('js-8', 'js', 8, 'Objetos y personajes', 'Media', 80),
  ('js-9', 'js', 9, 'Debugging como detective', 'Dificil', 120),
  ('js-10', 'js', 10, 'BOSS: Mini-juego publicable', 'Boss', 200)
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
  if v_done < 55 then
    raise exception 'Faltan lecciones por completar';
  end if;

  if not (
    exists (
      select 1 from public.proyectos_bloques
      where user_id = uid and publicado = true
        and (slug_publico like 'html-20-%' or slug_publico like 'html-10-%')
    )
    and exists (
      select 1 from public.proyectos_bloques
      where user_id = uid and publicado = true
        and (slug_publico like 'css-25-%' or slug_publico like 'css-10-%')
    )
    and exists (
      select 1 from public.proyectos_bloques
      where user_id = uid and publicado = true
        and slug_publico like 'js-10-%'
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

revoke all on function public.issue_cert() from public, anon;
grant execute on function public.issue_cert() to authenticated, service_role;
