import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `Política Editorial y Metodología de Pruebas | ${SITE_NAME}`,
  description: `Criterios técnicos con los que evaluamos máquinas de coser, agujas 130/705 H, bobinas Clase 15 y prensatelas en ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/politica-editorial/` },
};

export default function PoliticaEditorialPage() {
  return (
    <SimplePage
      title="Política Editorial y Metodología de Evaluación"
      crumb="Política editorial"
      href="/politica-editorial/"
      intro="Cómo analizamos cada máquina de coser, proyecto de costura y repuesto compatible para que aciertes a la primera."
    >
      <h2>1. Dirección Editorial</h2>
      <p>
        Todo el contenido de <strong>{SITE_NAME}</strong> está dirigido y
        supervisado por <strong>{LEGAL_OWNER}</strong> (domiciliado en{" "}
        {LEGAL_LOCATION} · <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>).
        Nuestra misión es eliminar la confusión técnica que enfrenta quien
        quiere comprar su primera máquina de coser en Estados Unidos o América
        Latina.
      </p>

      <h2>2. Los 4 Pilares de Nuestras Comparativas</h2>
      <ol>
        <li>
          <strong>Presupuesto honesto en USD:</strong> descartamos las
          mini-máquinas de plástico sin chasis metálico que pierden el tiempo de
          la lanzadera en pocas semanas y clasificamos modelos reales por tramos
          de inversión (<code>&lt;$150</code>, <code>$150–$250</code> y{" "}
          <code>$250–$500</code>).
        </li>
        <li>
          <strong>Facilidad de uso para principiantes:</strong> evaluamos la
          visibilidad del canillero superior <em>Drop-In</em>, la suavidad del
          pedal o limitador electrónico de velocidad, el enhebrador automático y
          el ojalador en 1 solo paso.
        </li>
        <li>
          <strong>Pruebas por proyectos reales:</strong> no nos limitamos a
          listar cuántas puntadas decorativas tiene un modelo; explicamos cómo
          se comporta al subir el bajo de un pantalón de vestir, al atravesar
          las 8-9 capas de la costura lateral de un jean o al arrastrar 2.5
          metros de tela de cortina.
        </li>
        <li>
          <strong>Verificación milimétrica de repuestos compatibles:</strong>{" "}
          especificamos siempre el sistema de aguja (<code>130/705 H</code> y su
          calibre de <code>70/10</code> a <code>110/18</code>), la clase exacta
          de bobina (<code>Clase 15 / SA156 de 11.5 mm</code>,{" "}
          <code>Clase 15J</code> o <code>Clase 66</code>) y el tipo de caña del
          prensatelas (<code>Low Shank Snap-On</code>).
        </li>
      </ol>

      <h2>3. Revisión y Actualización Continua</h2>
      <p>
        Si detectas algún cambio en el catálogo de un fabricante o deseas
        sugerir el análisis de un modelo específico disponible en Amazon, puedes
        escribirnos directamente a{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}
