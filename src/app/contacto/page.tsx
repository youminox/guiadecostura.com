import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import OpenChatButton from "@/components/OpenChatButton";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `Contacto | ${SITE_NAME}`,
  description: `Ponte en contacto con ${LEGAL_OWNER} (${LEGAL_LOCATION}), titular de ${SITE_NAME}, en ${LEGAL_EMAIL} o consulta en vivo a nuestra Asesora de Costura IA.`,
  alternates: { canonical: `${SITE_URL}/contacto/` },
};

export default function ContactoPage() {
  return (
    <SimplePage
      title="Contacto Oficial"
      crumb="Contacto"
      href="/contacto/"
      intro="¿Tienes dudas sobre qué máquina de coser elegir, qué aguja o bobina usa tu modelo o deseas comunicarte con la dirección del portal?"
    >
      <h2>1. Datos de Contacto Directo</h2>
      <ul>
        <li>
          <strong>Titular responsable:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico oficial:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>

      <h2>2. Respuesta Instantánea con Nuestra Asesora de Costura IA</h2>
      <p>
        Si necesitas saber ahora mismo qué máquina de coser comprar según tu
        presupuesto en Amazon Estados Unidos, qué aguja usar para arreglar un
        pantalón o coser cortinas, o qué bobina y prensatelas encajan en tu
        Brother, Singer o Janome, abre nuestro chat interactivo:
      </p>
      <div className="my-6">
        <OpenChatButton
          label="Abrir Asesora de Costura IA Ahora"
          prompt="Hola, quiero ayuda para elegir mi primera máquina de coser y saber qué agujas, bobinas y prensatelas compatibles comprar en Amazon."
          className="btn btn-buy shine"
        />
      </div>
    </SimplePage>
  );
}
