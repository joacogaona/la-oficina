import { BrandSignature, Envelope } from "./design-system";
import { site } from "./content/site";
import { Mapa } from "./features/locales/Mapa";
import { SubscriptionForm } from "./features/suscripcion/SubscriptionForm";
import lechuza from "./assets/lechuza.webp";

function Cover() {
  return <header className="cover office-surface" data-office-theme="red"><div className="office-container">
    <div className="cover-top">
      <p>{site.city}</p>
      <nav aria-label="Secciones" className="cover-nav">
        {site.locales.length > 0 && <a href="#cafes">Cafés</a>}
        <a href="#suscripcion">Suscripción</a>
        <a href="#cartas">Cartas</a>
      </nav>
    </div>
    <h1 className="cover-title"><BrandSignature className="office-signature--display" /></h1>
    <p className="cover-line">Cuentos por carta.</p>
    {/* What it is and the two ways to get one, before anything else: whoever arrives without an envelope in hand reads it on the first screen. */}
    <p className="cover-about">Escribimos cuentos para grandes y los hacemos llegar en papel: un sobre cerrado con un cuento y un objeto adentro. {site.locales.length > 0 ? <>Los encontrás <a href="#cafes">en cafés de Buenos Aires</a> o te llegan <a href="#suscripcion">a tu casa, uno por mes</a>.</> : <>Te llegan <a href="#suscripcion">a tu casa, uno por mes</a>.</>}</p>
  </div></header>;
}

/** Where the cuentos are sold. Only shops listed in `site.locales`: confirmed, with the agreement in place. */
function Locales() {
  if (site.locales.length === 0) return null;
  return <section id="cafes" className="block office-container" aria-labelledby="locales-title">
    <h2 id="locales-title" className="site-label block-label">Dónde encontrarlos</h2>
    <div className="block-body block-body--wide">
      <p className="block-lead">Buscá los sobres en estos cafés{site.precioEnCafes && <>: {site.precioEnCafes} cada uno</>}.</p>
      {/* What the staff hear most (rondas de cafés, 9-dic-2026): how it works. One line: each colour is a different cuento, revealed when opened. */}
      <p className="block-text">Cada color es un cuento distinto: cuál te tocó, lo sabés al abrirlo.</p>
      <div className="locales-layout">
        <Mapa locales={site.locales} />
        <ul className="locales">
          {site.locales.map(local => <li key={local.nombre} className="local">
            <img className="local-lechuza" src={lechuza} alt="" width="48" height="64" decoding="async" />
            <div className="local-body">
              <span className="local-name">{local.nombre}</span>
              {local.direccion && <span className="local-address">{local.direccion}</span>}
              <span className="local-place">{local.barrio}, {local.ciudad}</span>
              {local.mapa && <a className="local-link" href={local.mapa} target="_blank" rel="noreferrer">Cómo llegar<span className="office-sr-only"> (abre Google Maps en otra pestaña)</span></a>}
            </div>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}

/** Monthly subscription: one cuento a month to the reader's address, within the city for now. Two lines and a button; the form unfolds under it (a native details, so it works without JavaScript). The address comes by the form; the payment, by the Mercado Pago link after it. */
function Subscription() {
  return <section id="suscripcion" className="block office-container" aria-labelledby="suscripcion-title">
    <h2 id="suscripcion-title" className="site-label block-label">Un cuento por mes</h2>
    <div className="block-body">
      <p className="block-lead">Un cuento por mes en tu casa: {site.suscripcion.precioMensual} por mes, envío incluido.</p>
      {/* What arrives and how to leave, before asking for an address: the same promise the confirmation makes after the form. */}
      <p className="block-text">Llega en sobre cerrado, con un objeto adentro. Se renueva cada mes y la cancelás cuando quieras. Por ahora, solo en la Ciudad de Buenos Aires.</p>
      {/* Also as a gift (17-dic-2026 proposal): the same form, with the address of who receives it. */}
      <p className="block-text">También se regala: marcá “Es un regalo”, poné el nombre y la dirección de quien lo recibe, y tu mail para los avisos.</p>
      {site.formEndpoint
        ? <details className="subscription">
          <summary className="subscription-toggle office-button office-button--primary">Suscribirme</summary>
          <div className="subscription-panel"><SubscriptionForm /></div>
        </details>
        : <p className="block-text">Por ahora se pide por carta: nombre, dirección y un mail, a la dirección de abajo.</p>}
    </div>
  </section>;
}

/** The Oficina's own words, after the two ways to get a cuento and before the letters: the page first says where, then why. */
function Manifiesto() {
  return <section id="oficina" className="block office-container" aria-labelledby="oficina-title">
    <h2 id="oficina-title" className="site-label block-label">La Oficina</h2>
    <div className="block-body">
      {site.manifiesto.map(paragraph => <p key={paragraph} className="manifiesto">{paragraph}</p>)}
    </div>
  </section>;
}

function PostalAddress() {
  if (site.postal.length === 0) return <p className="postal-pending"><span className="site-label">Dirección pendiente</span>Todavía no tenemos casilla de correo. La dirección se publica acá cuando esté confirmada.</p>;
  return <address className="postal">{[site.name, ...site.postal].map(line => <span key={line}>{line}</span>)}</address>;
}

export default function App() {
  return <div className="site office-surface" data-office-theme="paper">
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Cover />
    <main id="contenido" tabIndex={-1}>
      <Locales />
      <Subscription />
      <Manifiesto />
      <section id="cartas" className="letters office-surface" data-office-theme="red"><div className="office-container letters-inner">
        <p className="letters-lead">Si querés mandar un cuento, mandanos una carta a:</p>
        <Envelope><PostalAddress /></Envelope>
        <p className="letters-note">Leemos todo lo que llega. Si dejás un mail o un teléfono en la carta, te contactamos.</p>
        {/* Letters are for cuentos; everything else goes by Instagram, the only link out of the page besides the directions. */}
        {site.instagram && <p className="letters-lead letters-contact">Para vender nuestros cuentos en tu local, hacernos una propuesta o preguntarnos algo, escribinos por <a href={site.instagram} target="_blank" rel="noreferrer">Instagram<span className="office-sr-only"> (abre en otra pestaña)</span></a>.</p>}
      </div></section>
    </main>
    <footer className="site-footer office-container"><span>{site.name} · {site.city}</span><span>La Oficina existe.</span></footer>
  </div>;
}
