import { DIRECCION, FACEBOOK, HORARIOS, MAPS, MAPS_EMBED } from "../../data/tienda.js";
import { wa } from "../../data/configuracion.js";
import "./Contacto.css";

export default function Contacto({ abierto }) {
  return (
    <section id="contacto" className="wrap centro">
      <small className="kicker naranja">SIEMPRE CERCA DE TI</small>
      <h2 className="azul-grande">Ubicación, Horarios y Contacto</h2>
      <p className="sub">Visítanos en nuestra tienda física o comunícate directamente con nuestro equipo de atención.</p>
      <div className="contacto izq">
        <div className="col">
          <div className="caja">
            <span className="ico-sq">📍</span>
            <div>
              <h4>Dirección de la Tienda</h4>
              <p>Papelería Denhil — {DIRECCION}.</p>
              <a className="link" href={MAPS} target="_blank" rel="noreferrer">Cómo llegar en Google Maps ↗</a>
            </div>
          </div>
          <div className="caja">
            <span className="ico-sq">🕗</span>
            <div>
              <h4>Horario de Atención</h4>
              {HORARIOS.map(({ dias, horas }) => (
                <div className="horario" key={dias}><b>{dias}:</b><span>{horas}</span></div>
              ))}
              <span className={`estado ${abierto ? "si" : "no"}`}>
                {abierto ? "Abierto ahora" : "Cerrado ahora"}
              </span>
            </div>
          </div>
          <div className="caja">
            <span className="ico-sq">💬</span>
            <div>
              <h4>Contacto por WhatsApp</h4>
              <p>Escríbenos para consultas, pedidos y cotizaciones.</p>
              <a className="btn btn-azul" href={wa("Hola, quiero comunicarme con Papelería Denhil.")} target="_blank" rel="noreferrer">
                Enviar mensaje
              </a>
            </div>
          </div>
          <div className="caja fb">
            <div>
              <h4>🌐 Comunidad en Facebook</h4>
              <p>Dinámicas, avisos de descanso y novedades</p>
              <a className="btn btn-azul btn-full" href={FACEBOOK} target="_blank" rel="noreferrer">Síguenos en Facebook →</a>
            </div>
          </div>
        </div>
        <div className="mapa">
          <div className="mapa-embed">
            <iframe
              title="Ubicación de Papelería Denhil"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="mapa-pie">
            <span>💡 Tus pedidos se atienden al instante por WhatsApp o directo en mostrador</span>
            <a className="link" href={MAPS} target="_blank" rel="noreferrer">Abrir en Google Maps ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
