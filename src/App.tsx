import { useEffect } from "react";
import type { ReactNode } from "react";
import { BrandSignature, Envelope } from "./design-system";
import { site } from "./content/site";
import { Archivo, Postal } from "./features/Archivo";
import { Mapa } from "./features/locales/Mapa";
import { Subscription } from "./features/suscripcion/Subscription";
import lechuza from "./assets/lechuza.webp";

const conCafes = site.locales.length > 0;
const barrios = [...new Set(site.locales.map(local => local.barrio))].join(" · ");

function Cover() {
  return <header className="cover cover--home office-surface" data-office-theme="red"><div className="office-container">
    <div className="cover-top">
      <p>{site.city}</p>
      <nav aria-label="Secciones" className="cover-nav">
        <a href="#suscripcion">Suscripción</a>
        <a href="#regalo">Regalar</a>
        {conCafes && <a href="#cafes">Cafés</a>}
        <a href="#archivo">Archivo</a>
        <a href="#cartas">Cartas</a>
      </nav>
    </div>
    <div className="portada">
      <div>
        <h1 className="cover-title"><BrandSignature className="office-signature--display" /></h1>
        <p className="cover-line">Cuentos por carta.</p>
        <p className="cover-about">Escribimos cuentos para grandes. En cada sobre, un cuento en papel y un objeto.</p>
        <p className="cover-about">{conCafes && <><a href="#cafes">En un café</a>, </>}<a href="#suscripcion">{conCafes ? "en casa" : "En casa"}</a> o <a href="#regalo">para regalar</a>.</p>
      </div>
      <Postal />
    </div>
  </div></header>;
}

function Opcion({ id, titulo, precio, zona, children }: {
  id: string; titulo: string; precio: string; zona: string; children: ReactNode;
}) {
  return <details id={id} className="opcion">
    <summary>
      <span className="opcion-titulo">{titulo}</span>
      <span className="opcion-dato">{precio}{precio && zona && " · "}{zona}</span>
      <span className="opcion-signo" aria-hidden="true" />
    </summary>
    <div className="opcion-panel">{children}</div>
  </details>;
}

function Locales() {
  return <div className="locales-layout">
    <div>
      <p className="block-text">Cada color es un cuento distinto. Elegí el sobre en el mostrador y pagá como indica el cartel.</p>
      <ol className="locales">
        {site.locales.map((local, index) => <li key={local.nombre} id={`local-${index + 1}`} className="local" tabIndex={-1}>
          <span className="local-numero">{index + 1}</span>
          <div className="local-body">
            <span className="local-name">{local.nombre}</span>
            {local.direccion && <span className="local-address">{local.direccion}</span>}
            {local.barrio !== barrios && <span className="local-place">{local.barrio}</span>}
          </div>
          {local.mapa && <a className="local-link" href={local.mapa} target="_blank" rel="noreferrer">Cómo llegar<span className="office-sr-only"> a {local.nombre} (abre Google Maps en otra pestaña)</span></a>}
        </li>)}
      </ol>
    </div>
    <div className="plano">
      <div className="plano-titulo site-label"><img src={lechuza} alt="" width="32" height="43" loading="lazy" />{barrios} · Buenos Aires</div>
      <Mapa locales={site.locales} />
    </div>
  </div>;
}

export function Opciones() {
  // Anchor navigation also opens its panel on direct links and browser history changes.
  useEffect(() => {
    const reveal = () => {
      const target = document.getElementById(location.hash.slice(1));
      const panel = target?.closest("details.opcion");
      if (panel instanceof HTMLDetailsElement && !panel.open) {
        panel.open = true;
        target?.scrollIntoView({ behavior: "instant" });
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  const mensual = site.suscripcion.precioMensual + " al mes";
  return <section className="opciones office-container" aria-label="Cómo conseguir un cuento">
    <Opcion id="suscripcion" titulo="Recibir un cuento por mes" precio={mensual} zona="CABA">
      <Subscription mode="self" />
    </Opcion>
    <Opcion id="regalo" titulo="Regalar la suscripción" precio={mensual} zona="CABA">
      <Subscription mode="gift" />
    </Opcion>
    {conCafes && <Opcion id="cafes" titulo="Buscar un sobre en un café" precio={site.precioEnCafes} zona={barrios}>
      <Locales />
    </Opcion>}
  </section>;
}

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
  return <div className="site office-surface" data-office-theme="paper" onClick={event => {
    // Cover and archive links must reopen a closed panel even if the hash hasn't changed.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const panel = link && document.getElementById(link.hash.slice(1));
    if (panel instanceof HTMLDetailsElement) panel.open = true;
  }}>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Cover />
    <main id="contenido" tabIndex={-1}>
      <Opciones />
      <Archivo />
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
