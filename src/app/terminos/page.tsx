import Link from "next/link";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata = { title: "Términos · BLOCKWEB" };

export default function Terminos() {
  return (
    <LegalShell title="Términos de uso">
      <p>
        Al crear una cuenta o usar BLOCKWEB aceptas estos términos. Si no estás
        de acuerdo, no uses la plataforma.
      </p>

      <LegalSection title="1. Qué es BLOCKWEB">
        <p>
          Una plataforma educativa para aprender HTML, CSS y JavaScript con
          bloques, lecciones, proyectos y un examen final. Es un proyecto en
          beta: algunas funciones pueden cambiar o fallar.
        </p>
      </LegalSection>

      <LegalSection title="2. Tu cuenta">
        <ul className="ml-5 list-disc flex flex-col gap-1">
          <li>Debes dar un email válido y mantener tu contraseña segura.</li>
          <li>No compartas tu cuenta ni suplantes a otra persona.</li>
          <li>Si eres menor de 14 años, necesitas permiso de tu tutor legal.</li>
          <li>Puedes pedir el borrado de tu cuenta escribiendo a contacto@blockweb.com.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Uso aceptable">
        <p>No está permitido:</p>
        <ul className="ml-5 list-disc flex flex-col gap-1">
          <li>Publicar contenido ilegal, violento, sexual, discriminatorio o que acose a alguien.</li>
          <li>Subir datos personales de otras personas sin su permiso.</li>
          <li>Hacer spam, phishing o intentar romper la seguridad de la plataforma.</li>
          <li>Copiar contenido con derechos de autor sin autorización.</li>
          <li>Usar la plataforma para suplantar a BLOCKWEB o a otra persona.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Tus proyectos y contenido">
        <p>
          Tú conservas la propiedad de los proyectos que creas. Nos das permiso
          para almacenarlos y mostrarlos en la plataforma cuando los publicas.
          Eres responsable de las imágenes y textos que subes.
        </p>
        <p>
          Podemos retirar contenido que incumpla estos términos o la ley, y
          suspender cuentas que abusen del servicio.
        </p>
      </LegalSection>

      <LegalSection title="5. Páginas públicas y reportes">
        <p>
          Los proyectos publicados pueden abrirse con un link. Cualquier persona
          puede reportarlos. Revisamos los reportes y podemos ocultar o borrar el
          contenido. No garantizamos que una página pública sea indexada por
          buscadores; de hecho, pedimos a los buscadores que no las indexen.
        </p>
      </LegalSection>

      <LegalSection title="6. Certificados">
        <p>
          Los certificados acreditan que completaste el recorrido y el examen de
          BLOCKWEB. No son un título oficial ni sustituyen una certificación
          profesional. Podemos revocar un certificado si detectamos fraude.
        </p>
      </LegalSection>

      <LegalSection title="7. Disponibilidad y responsabilidad">
        <p>
          Intentamos que la plataforma funcione bien, pero no garantizamos que
          esté siempre disponible ni que no tenga errores. En la medida en que la
          ley lo permita, no respondemos por daños indirectos derivados del uso
          del servicio.
        </p>
      </LegalSection>

      <LegalSection title="8. Privacidad">
        <p>
          El tratamiento de tus datos se explica en la{" "}
          <Link href="/privacidad" className="underline font-bold">
            política de privacidad
          </Link>.
        </p>
      </LegalSection>

      <LegalSection title="9. Cambios y contacto">
        <p>
          Podemos actualizar estos términos; si el cambio es importante, lo
          avisaremos. Para cualquier duda escribe a{" "}
          <a href="mailto:contacto@blockweb.com" className="underline font-bold">
            contacto@blockweb.com
          </a>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
