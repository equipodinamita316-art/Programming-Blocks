import Link from "next/link";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata = { title: "Contacto · BLOCKWEB" };

export default function Contacto() {
  return (
    <LegalShell title="Contacto">
      <p>
        ¿Tienes una duda, encontraste un fallo o quieres reportar una página?
        Escríbenos y te respondemos lo antes posible.
      </p>

      <LegalSection title="Soporte y reportes">
        <p>
          Email:{" "}
          <a href="mailto:contacto@blockweb.com" className="underline font-bold">
            contacto@blockweb.com
          </a>
        </p>
        <p>
          Para reportar una página pública, usa el botón “Reportar esta página”
          que aparece al final de cada proyecto. Si es urgente, incluye el link
          en el email.
        </p>
      </LegalSection>

      <LegalSection title="Privacidad y datos">
        <p>
          Para ejercer tus derechos de acceso, rectificación, supresión,
          oposición, limitación o portabilidad, escribe al mismo email con el
          asunto “Privacidad”. Responde desde el correo de tu cuenta para que
          podamos verificar la solicitud.
        </p>
      </LegalSection>

      <LegalSection title="Seguridad">
        <p>
          Si detectas una vulnerabilidad, no publiques datos de otras personas.
          Cuéntanos qué pasa y cómo reproducirlo para que podamos corregirlo.
        </p>
      </LegalSection>

      <LegalSection title="Antes de escribir">
        <p>
          Revisa los{" "}
          <Link href="/terminos" className="underline font-bold">
            términos
          </Link>
          , la{" "}
          <Link href="/privacidad" className="underline font-bold">
            privacidad
          </Link>{" "}
          y las{" "}
          <Link href="/cookies" className="underline font-bold">
            cookies
          </Link>
          . Muchas dudas ya están resueltas ahí.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
