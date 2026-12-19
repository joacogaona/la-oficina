import { site } from "../../content/site";
import { SubscriptionForm } from "../suscripcion/SubscriptionForm";

/**
 * /sigue/ (proposal of 17-dic-2026): where the card inside the envelope sends whoever already read a cuento. Not linked from the home page:
 * it is reached by the QR, so its visits in Web Analytics count the scans. It says one thing (the next one can come home) and opens the form.
 */
export function SiguePage() {
  return <div className="site office-surface" data-office-theme="paper">
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="cover cover--agenda office-surface" data-office-theme="red"><div className="office-container">
      <div className="cover-top">
        <p>{site.city}</p>
        <a className="cover-home" href="/">La Oficina</a>
      </div>
      <h1 className="agenda-title">El próximo, a tu casa.</h1>
      <p className="cover-line">Si este cuento llegó a tus manos, hay más esperando.</p>
    </div></header>
    <main id="contenido" tabIndex={-1}>
      <section id="suscripcion" className="block office-container" aria-labelledby="suscripcion-title">
        <h2 id="suscripcion-title" className="site-label block-label">Un cuento por mes</h2>
        <div className="block-body">
          <p className="block-lead">Un cuento por mes en tu casa: {site.suscripcion.precioMensual} por mes, envío incluido.</p>
          <p className="block-text">Llega en sobre cerrado, con un objeto adentro. Se renueva cada mes y la cancelás cuando quieras. Por ahora, solo en la Ciudad de Buenos Aires.</p>
          {site.formEndpoint
            ? <div className="subscription"><SubscriptionForm /></div>
            : <p className="block-text">Por ahora se pide por carta: nombre, dirección y un mail, a la dirección que figura en <a href="/#cartas">la página principal</a>.</p>}
        </div>
      </section>
      {site.locales.length > 0 && <section id="cafes" className="block office-container" aria-labelledby="cafes-title">
        <h2 id="cafes-title" className="site-label block-label">En los cafés</h2>
        <div className="block-body">
          <p className="block-text">¿Preferís buscarlo vos? Cada color es un cuento distinto: elegí uno que no hayas leído{site.precioEnCafes && <>. {site.precioEnCafes} cada uno</>}.</p>
          <ul className="sigue-locales">
            {site.locales.map(local => <li key={local.nombre}>
              <span className="local-name">{local.nombre}</span>{local.direccion && <span className="local-place"> · {local.direccion}</span>}
            </li>)}
          </ul>
        </div>
      </section>}
    </main>
    <footer className="site-footer office-container"><span>{site.name} · {site.city}</span><span>La Oficina existe.</span></footer>
  </div>;
}
