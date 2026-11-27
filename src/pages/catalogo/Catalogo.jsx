import { wa } from "../../data/configuracion.js";
import { CATEGORIAS, MARCAS } from "../../data/catalogo.js";
import TarjetaProducto from "./TarjetaProducto.jsx";
import "./Catalogo.css";

export default function Catalogo({
  categoria,
  setCategoria,
  busqueda,
  setBusqueda,
  productos,
  buscando,
  opcionDe,
  setOpcion,
  agregar,
  enCarrito,
}) {
  return (
    <section id="productos" className="wrap">
      <small className="kicker">📦 CATÁLOGO EXTENSO & SURTIDO INMEDIATO</small>
      <div className="cat-head">
        <div>
          <h2>Explora Nuestro Mundo de Todo</h2>
          <p className="sub">Selecciona tus artículos y pide cotización o apartado directo vía WhatsApp para entrega ágil en tienda.</p>
        </div>
        <div className="catalogo-acciones">
          <a className="link" href={wa("Hola, les envío mi lista completa para cotizar.")} target="_blank" rel="noreferrer">
            ¿Buscas una lista completa? Envíala aquí →
          </a>
        </div>
      </div>

      <div className="tabs" aria-label="Filtrar productos por categoría">
        {CATEGORIAS.map(([id, label]) => (
          <button
            type="button"
            key={id}
            className={!buscando && categoria === id ? "on" : ""}
            onClick={() => {
              setBusqueda("");
              setCategoria(id);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="marcas">
        <span>MARCAS LÍDERES EN INVENTARIO:</span>
        <div>
          {MARCAS.map((marca) => (
            <img key={marca.nombre} src={marca.logo} alt={marca.nombre} title={marca.nombre} className="logo-marca" />
          ))}
        </div>
      </div>

      <h3 className="mas-vendido">
        {buscando ? `🔍 Resultados para “${busqueda.trim()}” (${productos.length})` : "⭐ Lo Más Vendido en Mostrador"}
      </h3>

      {productos.length === 0 ? (
        <div className="vacio">
          <p>{buscando ? "No encontramos ese artículo en el catálogo, ¡pero puede que lo tengamos en tienda!" : "Estamos subiendo los productos de esta categoría. ¡Pregúntanos por WhatsApp lo que necesites!"}</p>
          <a className="btn btn-azul" href={wa(buscando ? `Hola, ¿tienen "${busqueda.trim()}"?` : "Hola, quiero consultar productos de esta categoría.")} target="_blank" rel="noreferrer">
            💬 Preguntar por WhatsApp
          </a>
        </div>
      ) : (
        <div className="carrusel-catalogo">
          <button
            type="button"
            className="carrusel-flecha carrusel-prev"
            aria-label="Ver productos anteriores"
            onClick={() => document.querySelector(".catalogo-carrusel")?.scrollBy({ left: -310, behavior: "smooth" })}
          >
            ‹
          </button>
          <div className="catalogo-carrusel">
            {productos.slice(0, 10).map((producto) => (
              <TarjetaProducto
                key={producto.id}
                producto={producto}
                clase="catalogo-card"
                opcionDe={opcionDe}
                setOpcion={setOpcion}
                agregar={agregar}
                enCarrito={enCarrito}
                mostrarEnCarrito
              />
            ))}
            <article className="catalogo-final-card" aria-label="Ver el catálogo completo">
              <span className="catalogo-final-icono">📚</span>
              <h4>¿Quieres ver todo el catálogo?</h4>
              <p>Explora todas las categorías y busca directamente el producto que necesitas.</p>
              <a className="btn btn-azul" href="?vista=catalogo" target="_blank" rel="noreferrer">
                Ver catálogo completo →
              </a>
            </article>
          </div>
          <button
            type="button"
            className="carrusel-flecha carrusel-next"
            aria-label="Ver más productos"
            onClick={() => document.querySelector(".catalogo-carrusel")?.scrollBy({ left: 310, behavior: "smooth" })}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
