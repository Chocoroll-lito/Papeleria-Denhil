import { wa } from "../../data/configuracion.js";
import { PASOS_IMPRESION, SERVICIOS as LISTA_SERVICIOS, TEMPORADAS } from "../../data/servicios.js";
import "./Servicios.css";

export default function Servicios() {
  return (
    <>
      <section className="wrap">
        <div className="temporadas">
          <div className="cat-head">
            <div>
              <small className="kicker naranja">TEMÁTICAS DINÁMICAS</small>
              <h2>Especial de Temporadas Denhil</h2>
              <p className="sub">Materiales preparados para las festividades, manualidades y listas del ciclo escolar.</p>
            </div>
            <a className="btn btn-borde btn-chico" href={wa("Hola, quiero consultar materiales específicos.")} target="_blank" rel="noreferrer">
              ❓ Consultar materiales específicos
            </a>
          </div>
          <div className="grid3">
            {TEMPORADAS.map((temporada) => (
              <div className="card-plana" key={temporada.titulo}>
                <span className="ico-sq">{temporada.icono}</span>
                <h4>{temporada.titulo}</h4>
                <p>{temporada.texto}</p>
                <a className="link" href={wa(temporada.msg)} target="_blank" rel="noreferrer">{temporada.cta} ›</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className="wrap centro">
        <small className="kicker naranja">SOLUCIONES PRÁCTICAS</small>
        <h2 className="azul-grande">Servicios de Cómputo e Impresión</h2>
        <p className="sub">Ahorra tiempo y filas. Realizamos tus impresiones y trámites con rapidez y la máxima resolución.</p>
        <div className="grid4 izq">
          {LISTA_SERVICIOS.map((servicio) => (
            <div className="card-plana" key={servicio.titulo}>
              <span className="ico-sq azul">{servicio.icono}</span>
              <h4>{servicio.titulo}</h4>
              <p>{servicio.texto}</p>
              <a className="link" href={wa(servicio.msg)} target="_blank" rel="noreferrer">{servicio.cta} ▹</a>
            </div>
          ))}
        </div>
      </section>

      <section id="imprimir" className="wrap">
        <div className="rapido">
          <div>
            <span className="chip chip-oscuro">⚡ Servicio Rápido Cero Filas</span>
            <h2>Envía tus archivos para imprimir y recógelos listos</h2>
            <p>
              ¿Llevas prisa para la escuela o la oficina? Mándanos tus documentos por WhatsApp
              especificando el formato (color o blanco y negro, doble cara, engrapado). Te confirmamos al instante y los recoges en mostrador sin esperar.
            </p>
            <div className="botones">
              <a className="btn btn-amarillo" href={wa("Hola, les envío un archivo para imprimir.")} target="_blank" rel="noreferrer">💬 Enviar por WhatsApp</a>
            </div>
          </div>
          <div className="como">
            <h4>☑ ¿Cómo funciona?</h4>
            <ol>{PASOS_IMPRESION.map((paso, indice) => <li key={paso}><b>{indice + 1}</b>{paso}</li>)}</ol>
          </div>
        </div>
      </section>
    </>
  );
}
