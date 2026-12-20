import { useState } from "react";
import { site } from "../../content/site";
import buzon from "../../assets/buzon.jpg";
import regalo from "../../assets/regalo.jpg";
import { SubscriptionForm } from "./SubscriptionForm";

function Questions() {
  const checkout = Boolean(site.suscripcion.url);
  return <div className="consultas">
    <details>
      <summary>¿Cuándo sale el primer sobre?</summary>
      <p>Después del primer pago, coordinamos el envío por mail. El primer sobre incluye una carta de bienvenida. Te avisamos cada vez que mandamos un cuento.</p>
    </details>
    <details>
      <summary>¿Cómo llega?</summary>
      <p>Cerca de los cafés de Villa Urquiza lo entregamos en mano o en el buzón. Al resto de la Ciudad lo mandamos por Correo Argentino.</p>
    </details>
    <details>
      <summary>¿Qué extensión tienen los cuentos?</summary>
      <p>Son cuentos cortos. El primero ocupa dos hojas y el segundo, cuatro.</p>
    </details>
    <details>
      <summary>¿Y si ya leí alguno?</summary>
      <p>En la nota del pedido, contanos qué número o color de sobre ya tenés.</p>
    </details>
    <details>
      <summary>¿Cómo cancelo?</summary>
      <p>{checkout ? "Podés cancelar la suscripción en Mercado Pago, desde la cuenta que usaste para pagar." : "Escribinos al mail desde el que te confirmamos los envíos para pedir la baja."}</p>
    </details>
  </div>;
}

/** The printed QR shares the same terms, but keeps the gift checkbox on its single form. */
export function Subscription({ mode }: { mode: "self" | "gift" | "choice" }) {
  const gift = mode === "gift";
  const [duration, setDuration] = useState("");
  return <div className={mode === "choice" ? "office-stack" : "pedido"}>
    <div className="office-stack pedido-info">
      {duration ? <>
        <p className="block-lead">Un cuento por mes durante {duration} meses.</p>
        <p>Consultá el precio y la disponibilidad para regalar en un solo pago, con envío dentro de la Ciudad de Buenos Aires.</p>
      </> : <>
        <p className="block-lead">{gift ? "Una carta por mes a su nombre." : "Un cuento por mes en tu casa."}</p>
        <p>{site.suscripcion.precioMensual} por mes, envío incluido. Solo en la Ciudad de Buenos Aires. Se renueva cada mes y la cancelás cuando quieras.</p>
        {gift && <p>Vos pagás y recibís los avisos. Podés sumar una dedicatoria al primer sobre.</p>}
        {site.formEndpoint && <p>{site.suscripcion.url
          ? "Después de enviar tus datos, pagás el primer mes en Mercado Pago para activar la suscripción."
          : "Cuando nos mandes los datos, te escribimos por mail para coordinar el pago y el primer envío."}</p>}
      </>}
    </div>
    <div className="pedido-formulario">
      {site.formEndpoint
        ? <SubscriptionForm mode={mode} duration={duration} onDuration={setDuration} />
        : <p className="block-text">Por ahora se pide por carta. Mandanos el nombre, la dirección y un mail a <a href="/#cartas">la dirección de la Oficina</a>.</p>}
    </div>
    {!duration && <div className="office-stack pedido-ayuda">
      <Questions />
      {mode !== "choice" && <img className="pedido-foto" src={gift ? regalo : buzon}
        alt={gift ? "El sobre rojo abierto con un cuento atado con hilo y un sello de lacre." : "Un sobre de La Oficina junto al buzón de una puerta de madera."}
        width={gift ? 480 : 512} height="640" loading="lazy" />}
    </div>}
  </div>;
}
