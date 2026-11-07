import Link from "next/link";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata = { title: "Cookies · BLOCKWEB" };

export default function Cookies() {
  return (
    <LegalShell title="Política de cookies">
      <p>
        BLOCKWEB usa lo mínimo para que el login y tu progreso funcionen. No
        usamos cookies de publicidad ni vendemos datos a anunciantes.
      </p>

      <LegalSection title="1. Cookies necesarias">
        <p>
          Supabase guarda cookies de sesión para mantenerte conectado de forma
          segura. Sin ellas no puedes entrar ni sincronizar tu avance. También
          pueden aparecer cookies técnicas de Google durante el login con Google.
        </p>
      </LegalSection>

      <LegalSection title="2. Almacenamiento local">
        <p>En tu navegador guardamos:</p>
        <ul className="ml-5 list-disc flex flex-col gap-1">
          <li>Lecciones completadas, XP y resultados del examen.</li>
          <li>Proyectos y certificados creados en este dispositivo.</li>
          <li>Preferencias básicas, como el nombre del certificado.</li>
        </ul>
        <p>
          Esto permite que la plataforma funcione aunque la nube falle o no
          tengas sesión. Al borrar los datos del navegador se pierde ese avance
          local; el de tu cuenta se conserva.
        </p>
      </LegalSection>

      <LegalSection title="3. Analítica y publicidad">
        <p>
          Ahora mismo no usamos analítica de terceros ni publicidad. Si en el
          futuro añadimos analítica, actualizaremos esta política y pediremos el
          consentimiento que corresponda.
        </p>
      </LegalSection>

      <LegalSection title="4. Cómo borrarlas">
        <p>
          Puedes borrar cookies y almacenamiento local desde la configuración de
          tu navegador. Si solo quieres cerrar la sesión, usa el botón de salir.
          Para borrar tu cuenta y los datos de la nube, escribe a{" "}
          <a href="mailto:contacto@blockweb.com" className="underline font-bold">
            contacto@blockweb.com
          </a>.
        </p>
      </LegalSection>

      <LegalSection title="5. Más información">
        <p>
          Consulta la{" "}
          <Link href="/privacidad" className="underline font-bold">
            política de privacidad
          </Link>{" "}
          y los{" "}
          <Link href="/terminos" className="underline font-bold">
            términos de uso
          </Link>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
