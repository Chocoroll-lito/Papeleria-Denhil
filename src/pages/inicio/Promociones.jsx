import { wa } from "../../data/configuracion.js";
import "./Promociones.css";

export default function Promociones() {
  return (
    <section id="promociones" className="wrap">
      <div className="promo">
        <div>
          <span className="chip chip-amarillo">¡PROMOCIÓN ESCOLAR Y DE OFICINA!</span>
          <h2>En la compra de 5 productos del mismo precio, ¡el sexto tiene 50% de descuento!</h2>
          <p>Aplica en cuadernos, bolígrafos, cartulinas, carpetas y consumibles seleccionados para que surtas tu lista completa ahorrando más.</p>
        </div>
        <a className="btn btn-amarillo" href={wa("Hola, quiero aprovechar la promoción del sexto producto al 50%.")} target="_blank" rel="noreferrer">
          🏷️ Aprovechar oferta vía WhatsApp
        </a>
      </div>
    </section>
  );
}
