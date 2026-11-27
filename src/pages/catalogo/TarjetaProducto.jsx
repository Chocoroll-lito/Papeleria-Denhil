import { useState } from "react";

export default function TarjetaProducto({
  producto,
  clase,
  opcionDe,
  setOpcion,
  agregar,
  enCarrito,
  mostrarEnCarrito = false,
}) {
  const [detalle, setDetalle] = useState("");

  return (
    <article className={`card ${clase}`}>
      <div className="card-img">
        <span className="tag">{producto.tag.toUpperCase()}</span>
        {producto.img && (
          <img
            src={encodeURI(producto.img)}
            alt={producto.nombre}
            loading="lazy"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
          />
        )}
        {producto.icono && <span className="ico">{producto.icono}</span>}
      </div>
      <div className="card-body">
        {producto.marca && <small>Marca: {producto.marca}</small>}
        <h4>{producto.nombre}</h4>
        <p>{producto.desc}</p>
        {producto.opciones && (
          <label className="opcion">
            <span>{producto.opcionesTitulo}:</span>
            <select
              value={opcionDe(producto)}
              onChange={(event) => setOpcion((actual) => ({ ...actual, [producto.id]: event.target.value }))}
            >
              {producto.opciones.map((opcion) => <option key={opcion} value={opcion}>{opcion}</option>)}
            </select>
          </label>
        )}
        {producto.campoTexto && (
          <label className="campo-texto">
            <span>{producto.campoTexto.etiqueta}</span>
            <input
              type="text"
              value={detalle}
              onChange={(event) => setDetalle(event.target.value)}
              placeholder={producto.campoTexto.placeholder}
            />
          </label>
        )}
        <span className="stock">● {producto.estado}</span>
        {mostrarEnCarrito && enCarrito(producto.id) > 0 && (
          <span className="en-carrito">✓ {enCarrito(producto.id)} en tu carrito</span>
        )}
        <button className="btn btn-azul btn-full" onClick={() => agregar(producto, detalle)}>
          🛒 Agregar al carrito
        </button>
      </div>
    </article>
  );
}
