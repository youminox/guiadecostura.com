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
  title: `Sobre Nosotros y Carlos Eden Lingan Borja | ${SITE_NAME}`,
  description: `Conoce la misión de ${SITE_NAME} y a su fundador ${LEGAL_OWNER} (${LEGAL_LOCATION}), especialistas en guías de máquinas de coser y repuestos compatibles.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <SimplePage
      title={`Sobre ${SITE_NAME}`}
      crumb="Sobre nosotros"
      href="/sobre-nosotros/"
      intro="Tu guía independiente en español para elegir tu primera máquina de coser, dominar proyectos desde arreglar pantalones hasta coser cortinas y acertar con cada aguja, bobina y prensatelas."
    >
      <h2>¿Por qué creamos {SITE_NAME}?</h2>
      <p>
        Cuando alguien decide comprar su primera máquina de coser en Amazon
        Estados Unidos, suele encontrarse con dos problemas: fichas de producto
        en inglés llenas de términos confusos (<em>Drop-In Bobbin</em>,{" "}
        <em>Low Shank</em>, <em>Walking Foot</em>, <em>Class 15 vs 15J</em>) y
        recomendaciones genéricas que no explican si la máquina realmente podrá
        subir el dobladillo de un pantalón vaquero o coser unas cortinas para la
        sala sin atascarse.
      </p>
      <p>
        <strong>{SITE_NAME}</strong> nació para resolver exactamente eso en
        español claro, práctico y estructurado en <strong>600 guías</strong>:
        comparamos cada máquina según tu presupuesto, tu nivel de experiencia y
        los proyectos que quieres hacer en casa, y te decimos con exactitud qué
        agujas, bobinas y prensatelas son 100 % compatibles.
      </p>

      <h2>Fundador y Dirección Editorial</h2>
      <ul>
        <li>
          <strong>Titular y Director Editorial:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico directo:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>
      <p>
        Además de nuestras 600 guías escritas, hemos desarrollado la{" "}
        <strong>Asesora de Costura IA</strong> integrada en la esquina inferior
        derecha de todas las páginas, disponible las 24 horas para responder tus
        dudas de compatibilidad y recomendarte el equipo ideal en Amazon.
      </p>
    </SimplePage>
  );
}
