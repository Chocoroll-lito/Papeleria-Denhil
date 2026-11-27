import { useMemo, useState } from "react";
import { wa } from "../../data/configuracion.js";
import { CATEGORIAS, PRODUCTOS } from "../../data/catalogo.js";
import TarjetaProducto from "./TarjetaProducto.jsx";
import "./Catalogo.css";

export default function CatalogoCompleto({
  busqueda,
  setBusqueda,
  opcionDe,
  setOpcion,
  agregar,
}) {
  const [categoria, setCategoria] = useState("todos");
  const buscando = busqueda.trim() !== "";
  const resultadoBusqueda = useMemo(() => {
    const texto = busqueda.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return PRODUCTOS.filter((producto) => {
      const coincideCategoria = categoria === "todos" || producto.cat === categoria;
      if (!texto) return coincideCategoria;
      const coincideBusqueda = `${producto.nombre} ${producto.desc} ${producto.marca} ${producto.tag} ${producto.cat}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(texto);
      return coincideCategoria && coincideBusqueda;
    });
  }, [busqueda, categoria]);

  const renderProductos = (productos) => (
    <div className="catalogo-grid-completo">
      {productos.map((producto) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          clase="catalogo-card-completa"
          opcionDe={opcionDe}
          setOpcion={setOpcion}
          agregar={agregar}
        />
      ))}
    </div>
  );

  return (
    <main className="wrap catalogo-completo-wrap">
      <small className="kicker">📦 INVENTARIO POR CATEGORÍA</small>
      <div className="catalogo-completo-titulo">
        <div>
          <h1>Catálogo completo</h1>
          <p>Encuentra rápidamente lo que necesitas y revisa sus presentaciones disponibles.</p>
        </div>
      </div>

      <label className="buscador-catalogo">
        <span aria-hidden="true">🔍</span>
        <input
          type="search"
          value={busqueda}
          onChange={(event) => setBusqueda(event.target.value)}
          placeholder="Buscar productos, marcas o categorías..."
          autoFocus
        />
        {buscando && (
          <button type="button" onClick={() => setBusqueda("")} aria-label="Borrar búsqueda">✕</button>
        )}
      </label>

      <div className="tabs" aria-label="Filtrar catálogo por categoría">
        {CATEGORIAS.map(([id, label]) => (
          <button
            type="button"
            key={id}
            className={categoria === id ? "on" : ""}
            onClick={() => setCategoria(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {(buscando || categoria !== "todos") ? (
        <section className="catalogo-grupo">
          <h2>
            {buscando
              ? `Resultados para “${busqueda.trim()}”`
              : CATEGORIAS.find(([id]) => id === categoria)?.[1]}
            <span> ({resultadoBusqueda.length})</span>
          </h2>
          {resultadoBusqueda.length === 0 ? (
            <div className="vacio">
              <p>No encontramos ese producto. Consulta disponibilidad directamente con nosotros.</p>
              <a className="btn btn-azul" href={wa(`Hola, ¿tienen "${busqueda.trim()}"?`)} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>
            </div>
          ) : renderProductos(resultadoBusqueda)}
        </section>
      ) : (
        CATEGORIAS.filter(([id]) => id !== "todos").map(([id, label]) => {
          const productosCategoria = PRODUCTOS.filter((producto) => producto.cat === id);
          if (productosCategoria.length === 0) return null;
          return (
            <section className="catalogo-grupo" id={`categoria-${id}`} key={id}>
              <h2>{label} <span>({productosCategoria.length})</span></h2>
              {renderProductos(productosCategoria)}
            </section>
          );
        })
      )}
    </main>
  );
}
