import Link from "next/link";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata = { title: "Privacidad · BLOCKWEB" };

export default function Privacidad() {
  return (
    <LegalShell title="Política de privacidad">
      <p>
        BLOCKWEB es una plataforma educativa para aprender HTML, CSS y JavaScript.
        Esta política explica qué datos usamos, para qué y qué derechos tienes.
      </p>

      <LegalSection title="1. Quién trata tus datos">
        <p>
          El equipo de BLOCKWEB. Para cualquier duda o solicitud escribe a{" "}
          <a href="mailto:contacto@blockweb.com" className="underline font-bold">
            contacto@blockweb.com
          </a>.
        </p>
      </LegalSection>

      <LegalSection title="2. Qué datos recogemos">
        <ul className="ml-5 list-disc flex flex-col gap-1">
          <li>Cuenta: email, nombre o nick, contraseña cifrada o identificador de Google.</li>
          <li>Progreso: lecciones completadas, XP, resultados del examen y fechas.</li>
          <li>Proyectos: código HTML/CSS/JS, imágenes que subas y el link público que generes.</li>
          <li>Certificados: código, nota y nombre que aparecen en el certificado.</li>
          <li>Datos técnicos básicos necesarios para el login y la seguridad.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Para qué los usamos">
        <ul className="ml-5 list-disc flex flex-col gap-1">
          <li>Crear y mantener tu cuenta y sincronizar tu avance entre dispositivos.</li>
          <li>Mostrar tus proyectos y emitir certificados verificables.</li>
          <li>Prevenir abuso, spam y contenido ilegal, y atender reportes.</li>
          <li>Responder a tus solicitudes de soporte o de derechos.</li>
        </ul>
        <p>
          No vendemos tus datos ni los usamos para publicidad personalizada.
          La base legal es la ejecución del servicio, tu consentimiento y el
          interés legítimo en mantener la plataforma segura.
        </p>
      </LegalSection>

      <LegalSection title="4. Con quién los compartimos">
        <p>
          Usamos proveedores técnicos que tratan datos por nuestra cuenta:
          Supabase (base de datos, login y almacenamiento) y Google (si eliges
          entrar con Google). No cedemos datos a terceros para publicidad.
        </p>
      </LegalSection>

      <LegalSection title="5. Cuánto tiempo los conservamos">
        <p>
          Mientras tu cuenta esté activa. Si pides el borrado, eliminamos tu
          cuenta y tus datos asociados, salvo lo que debamos conservar por ley
          o para atender reclamaciones.
        </p>
      </LegalSection>

      <LegalSection title="6. Tus derechos">
        <p>
          Puedes pedir acceso, rectificación, supresión, oposición, limitación y
          portabilidad escribiendo a{" "}
          <a href="mailto:contacto@blockweb.com" className="underline font-bold">
            contacto@blockweb.com
          </a>. También puedes reclamar ante la autoridad de protección de datos
          de tu país.
        </p>
      </LegalSection>

      <LegalSection title="7. Menores de edad">
        <p>
          Si tienes menos de 14 años, necesitas la autorización de tu madre,
          padre o tutor para crear la cuenta. Si eres tutor y crees que un menor
          nos dio datos sin permiso, escríbenos y los borraremos.
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies y almacenamiento local">
        <p>
          Usamos cookies necesarias para la sesión y almacenamiento local para tu
          progreso y proyectos. Tienes el detalle en la{" "}
          <Link href="/cookies" className="underline font-bold">
            política de cookies
          </Link>.
        </p>
      </LegalSection>

      <LegalSection title="9. Seguridad">
        <p>
          Aplicamos HTTPS, control de acceso por filas en la base de datos y
          separación de archivos por usuario. Ningún sistema es 100% infalible:
          si detectas un problema, avísanos cuanto antes.
        </p>
      </LegalSection>

      <LegalSection title="10. Cambios">
        <p>
          Podemos actualizar esta política. Si el cambio es importante, lo
          avisaremos en la plataforma antes de aplicarlo.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
