import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: `Divulgación de Afiliados de Amazon | ${SITE_NAME}`,
  description: `Declaración de transparencia sobre enlaces de afiliado de Amazon Estados Unidos (${AMAZON_TAG_US}) y España (${AMAZON_TAG_ES}) en ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/divulgacion-de-afiliados/` },
};

export default function DivulgacionDeAfiliadosPage() {
  return (
    <SimplePage
      title="Divulgación de Afiliados de Amazon"
      crumb="Divulgación de afiliados"
      href="/divulgacion-de-afiliados/"
      intro="Transparencia total sobre cómo financiamos nuestras 600 guías gratuitas de costura, comparativas de máquinas y tablas de compatibilidad."
    >
      <h2>1. Declaración Oficial de Afiliación con Amazon</h2>
      <p>
        <strong>{SITE_NAME}</strong> (<code>guiadecostura.com</code>),
        titularidad de <strong>{LEGAL_OWNER}</strong>, domiciliado en{" "}
        <strong>{LEGAL_LOCATION}</strong> (<a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        ), participa en el{" "}
        <strong>Programa de Afiliados de Amazon.com Associates</strong> (Estados
        Unidos y Global, con ID de rastreo oficial{" "}
        <code>{AMAZON_TAG_US}</code>) y en el{" "}
        <strong>Programa de Afiliados de Amazon EU</strong> (España, con ID de
        seguimiento oficial <code>{AMAZON_TAG_ES}</code>).
      </p>
      <p>
        <em>
          «En calidad de Afiliado de Amazon, GuiaDeCostura.com obtiene ingresos
          por las compras adscritas que cumplen los requisitos aplicables.»
        </em>
      </p>

      <h2>2. ¿Te cuesta más caro comprar a través de nuestros enlaces?</h2>
      <p>
        <strong>No, nunca.</strong> El precio que pagas en{" "}
        <code>Amazon.com</code> o <code>Amazon.es</code> es exactamente el mismo
        (incluyendo ofertas Prime, cupones y descuentos del día) tanto si entras
        desde nuestras tarjetas de recomendación como si buscas el producto por
        tu cuenta. La pequeña comisión que sostiene este proyecto procede
        íntegramente del presupuesto publicitario de Amazon.
      </p>

      <h2>3. Independencia Editorial y Criterio de Recomendación</h2>
      <p>
        Nuestras recomendaciones de máquinas de coser (Brother, Singer, Janome,
        Juki, Bernette), agujas (Schmetz, Singer, Organ sistema 130/705 H),
        bobinas (Clase 15 / SA156, Clase 15J, Clase 66) y prensatelas de caña
        baja se basan estrictamente en:
      </p>
      <ul>
        <li>
          La adecuación real al <strong>presupuesto</strong> del lector y su{" "}
          <strong>facilidad de uso</strong> para principiantes.
        </li>
        <li>
          La capacidad demostrada del motor y arrastre para los{" "}
          <strong>proyectos</strong> analizados (desde subir el bajo de un
          pantalón o un jean hasta coser cortinas largas).
        </li>
        <li>
          La <strong>compatibilidad mecánica exacta</strong> en milímetros para
          evitar que el usuario compre un repuesto que no encaje en su máquina.
        </li>
      </ul>
    </SimplePage>
  );
}
