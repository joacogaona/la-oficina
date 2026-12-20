import { archivo, sobreDePortada } from "../content/archivo";
import { site } from "../content/site";
import { EditorialQuote } from "../design-system";
import buzon from "../assets/buzon.jpg";
import "./archivo.css";

export function Postal() {
  return <details className="postal-lectura office-surface" data-office-theme="paper">
    <summary>
      <img src={buzon} width="512" height="640" fetchPriority="high" alt="Un sobre negro cerrado con lacre junto al buzón de una puerta de madera." />
      <span className="postal-pie">
        <span className="site-label">N.º {sobreDePortada.numero}</span>
        <span className="postal-abrir">Abrir el sobre</span>
        <span className="postal-cerrar">Cerrar el sobre</span>
      </span>
    </summary>
    <div className="postal-reverso">
      <EditorialQuote>“{sobreDePortada.frase}”</EditorialQuote>
      <a href="#archivo">Ver los otros sobres</a>
    </div>
  </details>;
}

export function Archivo() {
  return <section id="archivo" className="office-container archivo" aria-labelledby="archivo-title">
    <div className="archivo-encabezado">
      <h2 id="archivo-title" className="site-label">Archivo de cuentos</h2>
      <p className="block-lead">Cada sobre lleva una frase del cuento. El título se descubre al abrirlo.</p>
    </div>
    <div className="expedientes">
      {archivo.map(({ numero, foto, color, alt, frase }) =>
        <article className="expediente" key={numero}>
          <h3 className="site-label">N.º {numero} <span>Sobre {color}</span></h3>
          <img src={foto} width="512" height="640" loading="lazy" alt={alt} />
          <EditorialQuote>“{frase}”</EditorialQuote>
        </article>)}
    </div>
    <footer className="archivo-cierre">
      <p className="block-lead">El resto se lee en papel.</p>
      <p className="archivo-enlaces">
        {site.locales.length > 0 && <>
          <a href="#cafes">Encontrá un café</a>
          <span aria-hidden="true">·</span>
        </>}
        <a href="#suscripcion">Recibí un cuento por mes</a>
      </p>
    </footer>
  </section>;
}
