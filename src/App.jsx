import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Catalogo from "./pages/catalogo/Catalogo.jsx";
import CatalogoCompleto from "./pages/catalogo/CatalogoCompleto.jsx";
import Contacto from "./pages/inicio/Contacto.jsx";
import Historia from "./pages/historia/Historia.jsx";
import Inicio from "./pages/inicio/Inicio.jsx";
import Promociones from "./pages/inicio/Promociones.jsx";
import Servicios from "./pages/inicio/Servicios.jsx";
import { PRODUCTOS } from "./data/catalogo.js";
import { FOTOS } from "./data/tienda.js";
import { ANIO_ACTUAL, ESTADO_ABIERTO_INICIAL, estaAbierto, wa } from "./data/configuracion.js";

const NAV = [
  ["inicio", "Inicio"],
  ["productos", "Productos"],
  ["contacto", "Contacto"],
];

const quitarAcentos = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function App() {
  const [categoria, setCategoria] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [seccion, setSeccion] = useState("inicio");
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [abierto, setAbierto] = useState(ESTADO_ABIERTO_INICIAL);
  const [mostrarArriba, setMostrarArriba] = useState(false);
  const [verSug, setVerSug] = useState(false);
  const vistaHistoria = new URLSearchParams(window.location.search).get("vista") === "historia";
  const vistaCatalogoCompleto = new URLSearchParams(window.location.search).get("vista") === "catalogo";

  /* ================= 🛒 CARRITO ================= */
  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem("denhil-carrito-v2"));
      return Array.isArray(guardado) ? guardado : [];
    } catch {
      return [];
    }
  });
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [cliente, setCliente] = useState("");
  const [notas, setNotas] = useState("");
  const [aviso, setAviso] = useState("");
  const [opcion, setOpcion] = useState({}); // opción elegida por producto

  // Guarda el carrito para que no se pierda al recargar
  useEffect(() => {
    try { localStorage.setItem("denhil-carrito-v2", JSON.stringify(carrito)); } catch { /* sin almacenamiento */ }
  }, [carrito]);

  // Bloquea el scroll de la página y cierra con Escape cuando el carrito está abierto
  useEffect(() => {
    document.body.style.overflow = carritoAbierto ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setCarritoAbierto(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [carritoAbierto]);

  // Oculta el aviso "Agregado" a los 1.8 segundos
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 1800);
    return () => clearTimeout(t);
  }, [aviso]);

  const lineas = useMemo(
    () =>
      carrito
        .map(({ id, opc, cant, detalle }) => ({
          p: PRODUCTOS.find((x) => x.id === id),
          opc,
          cant,
          detalle: detalle || "",
        }))
        .filter((l) => l.p && (!l.p.opciones || l.p.opciones.includes(l.opc))),
    [carrito]
  );
  const totalItems = lineas.reduce((n, l) => n + l.cant, 0);
  const enCarrito = (id) => carrito.filter((c) => c.id === id).reduce((n, c) => n + c.cant, 0);
  const opcionDe = (p) => (p.opciones ? opcion[p.id] || p.opciones[0] : undefined);

  const agregar = (p, detalleProducto = "") => {
    const opc = opcionDe(p);
    const detalle = p.campoTexto ? detalleProducto.trim() : "";
    const igual = (c) =>
      c.id === p.id && c.opc === opc && (c.detalle || "") === detalle;
    setCarrito((prev) =>
      prev.some(igual)
        ? prev.map((c) => (igual(c) ? { ...c, cant: c.cant + 1 } : c))
        : [...prev, { id: p.id, opc, cant: 1, detalle }]
    );
    setAviso(`✓ ${p.nombre}${opc ? " (" + opc + ")" : ""} agregado al carrito`);
  };
  const cambiar = (id, opc, delta, detalle = "") =>
    setCarrito((prev) =>
      prev
        .map((c) =>
          c.id === id && c.opc === opc && (c.detalle || "") === detalle
            ? { ...c, cant: c.cant + delta }
            : c
        )
        .filter((c) => c.cant > 0)
    );
  const quitar = (id, opc, detalle = "") =>
    setCarrito((prev) =>
      prev.filter((c) => !(c.id === id && c.opc === opc && (c.detalle || "") === detalle))
    );
  const vaciar = () => setCarrito([]);

  // Mensaje que se envía a WhatsApp
  const partes = ["Hola, este es mi carrito de Papelería Denhil 🛒"];
  if (cliente.trim()) partes.push(`Nombre: ${cliente.trim()}`);
  partes.push(
    "",
    "Productos:",
    ...lineas.map(({ p, opc, cant, detalle }) =>
      `• ${cant} x ${p.nombre}${opc ? " - " + opc : ""}${detalle ? `\n  Tema solicitado: ${detalle}` : ""}`
    ),
    "",
    `Total de artículos: ${totalItems}`
  );
  if (notas.trim()) partes.push(`Notas: ${notas.trim()}`);
  partes.push("", "Quedo al pendiente para confirmar disponibilidad y precio. ¡Gracias!");
  const mensajeCarrito = partes.join("\n");

  // Sección activa en el menú + botón "volver arriba"
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140;
      let actual = "inicio";
      NAV
        .map(([id]) => document.getElementById(id))
        .filter((element) => element && element.offsetTop <= y)
        .sort((a, b) => a.offsetTop - b.offsetTop)
        .forEach((element) => { actual = element.id; });
      setSeccion(actual);
      setMostrarArriba(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const actualizarEstado = () => setAbierto(estaAbierto(new Date()));
    actualizarEstado();
    const intervalo = setInterval(actualizarEstado, 60000);
    return () => clearInterval(intervalo);
  }, []);

  const irA = (id) => {
    setMenuAbierto(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const productos = useMemo(() => {
    const q = quitarAcentos(busqueda.trim());
    if (!q) return categoria === "todos" ? PRODUCTOS : PRODUCTOS.filter((p) => p.cat === categoria);
    return PRODUCTOS.filter((p) =>
      quitarAcentos(`${p.nombre} ${p.desc} ${p.marca} ${p.tag}`).includes(q)
    );
  }, [busqueda, categoria]);

  const buscando = busqueda.trim() !== "";

  if (vistaCatalogoCompleto) {
    return (
      <div className="app catalogo-completo">
        <header className="nav">
          <div className="wrap nav-in catalogo-nav vista-nav">
            <button className="logo" onClick={() => { window.location.href = window.location.pathname; }}>
              <img className="logo-ico" src="/marcas/logoPape.jpeg" alt="" />
              <span>
                <b>Papelería Denhil</b>
                <small>CATÁLOGO COMPLETO</small>
              </span>
            </button>
            <a className="btn btn-borde" href={window.location.pathname}>← Volver a la tienda</a>
          </div>
        </header>
        <CatalogoCompleto
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          opcionDe={opcionDe}
          setOpcion={setOpcion}
          agregar={agregar}
        />
        {aviso && <div className="toast">{aviso}</div>}
      </div>
    );
  }

  if (vistaHistoria) {
    return (
      <div className="app">
        <header className="nav">
          <div className="wrap nav-in vista-nav">
            <button className="logo" onClick={() => { window.location.href = window.location.pathname; }}>
              <img className="logo-ico" src="/marcas/logoPape.jpeg" alt="" />
              <span>
                <b>Papelería Denhil</b>
                <small>UN MUNDO DE TODO</small>
              </span>
            </button>
            <a className="btn btn-borde" href={window.location.pathname}>← Volver a la tienda</a>
          </div>
        </header>
        <Historia fotos={FOTOS} />
      </div>
    );
  }

  return (
    <div className="app">
      {/* Navegación */}
      <header className="nav">
        <div className="wrap nav-in main-nav">
          <button className="logo" onClick={() => irA("inicio")}>
            <img className="logo-ico" src="/marcas/logoPape.jpeg" alt="" />
            <span>
              <b>Papelería Denhil</b>
              <small>UN MUNDO DE TODO</small>
            </span>
          </button>

          <nav className={`links ${menuAbierto ? "open" : ""}`}>
            {NAV.map(([id, label]) => (
              <button key={id} className={seccion === id ? "on" : ""} onClick={() => irA(id)}>
                {label}
              </button>
            ))}
          </nav>

          <div className="buscar">
            🔍
            <input
              value={busqueda}
              placeholder="Busca cuadernos, copias..."
              onChange={(e) => { setBusqueda(e.target.value); setVerSug(true); }}
              onFocus={() => setVerSug(true)}
              onBlur={() => setTimeout(() => setVerSug(false), 150)}
              onKeyDown={(e) => {
                if (e.key === "Enter") { setVerSug(false); irA("productos"); }
                if (e.key === "Escape") setVerSug(false);
              }}
            />
            {buscando && (
              <button className="limpiar" onClick={() => setBusqueda("")} aria-label="Borrar búsqueda">✕</button>
            )}
            {buscando && verSug && (
              <ul className="sugerencias">
                {productos.length === 0 ? (
                  <li className="sin">Sin coincidencias, pregúntanos por WhatsApp</li>
                ) : (
                  productos.slice(0, 5).map((p) => (
                    <li
                      key={p.id}
                      onMouseDown={() => {
                        setBusqueda(p.nombre);
                        setVerSug(false);
                        irA("productos");
                      }}
                    >
                      <span className="sug-ico">{p.img ? <img src={encodeURI(p.img)} alt="" /> : p.icono}</span>
                      <div><b>{p.nombre}</b><small>{p.tag} • {p.estado}</small></div>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>

          <a className="btn btn-borde btn-historia" href="?vista=historia" aria-label="Nuestra historia">
            ♡<span className="historia-txt"> Nuestra historia</span>
          </a>
          {/* 🛒 Botón del carrito */}
          <button className="btn-carrito" onClick={() => setCarritoAbierto(true)} aria-label="Abrir carrito">
            🛒<span className="carrito-txt"> Carrito</span>
            {totalItems > 0 && <i className="badge">{totalItems}</i>}
          </button>
          <button className="burger" onClick={() => setMenuAbierto(!menuAbierto)} aria-label="Menú">
            {menuAbierto ? "✕" : "☰"}
          </button>
        </div>
      </header>

      <Inicio irA={irA} fotos={FOTOS} />
      <Promociones />

      <Catalogo
        categoria={categoria}
        setCategoria={setCategoria}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        productos={productos}
        buscando={buscando}
        opcionDe={opcionDe}
        setOpcion={setOpcion}
        agregar={agregar}
        enCarrito={enCarrito}
      />
      <Servicios />

      <Contacto abierto={abierto} />

      {/* Footer */}
      <footer className="footer">
        <div className="wrap foot-grid">
          <div>
            <h4>Papelería Denhil</h4>
            <small className="naranja-t">UN MUNDO DE TODO</small>
            <p>Tradición familiar y servicio comprometido con el aprendizaje y los proyectos de toda nuestra comunidad escolar y empresarial.</p>
          </div>
          <div>
            <h4>Catálogo y Servicios</h4>
            <button onClick={() => { setBusqueda(""); setCategoria("todos"); irA("productos"); }}>Productos Escolares</button>
            <button onClick={() => irA("servicios")}>Servicios de Impresión</button>
            <button onClick={() => irA("promociones")}>Promociones del Mes</button>
          </div>
          <div>
            <h4>Conócenos</h4>
            <a href="?vista=historia">Historia Denhil</a>
            <button onClick={() => irA("contacto")}>Ubicación y Horarios</button>
          </div>
        </div>
        <div className="wrap foot-pie">
          <span>© {ANIO_ACTUAL} Papelería Denhil. Un Mundo de Todo. Todos los derechos reservados.</span>
          <span>Hecho con dedicación familiar • <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Volver arriba</button></span>
        </div>
      </footer>

      {/* 🛒 Panel del carrito */}
      {carritoAbierto && <div className="overlay" onClick={() => setCarritoAbierto(false)} />}
      <aside className={`drawer ${carritoAbierto ? "open" : ""}`} aria-hidden={!carritoAbierto}>
        <div className="drawer-head">
          <h3>🛒 Mi carrito</h3>
          <button onClick={() => setCarritoAbierto(false)} aria-label="Cerrar carrito">✕</button>
        </div>

        {lineas.length === 0 ? (
          <div className="drawer-vacio">
            <span>🛒</span>
            <p>Tu carrito está vacío. Agrega productos del catálogo y envíanos tu pedido por WhatsApp.</p>
            <button className="btn btn-azul" onClick={() => { setCarritoAbierto(false); irA("productos"); }}>
              Ver productos
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-lista">
              {lineas.map(({ p, opc, cant, detalle }) => (
                <li key={p.id + "|" + (opc || "") + "|" + detalle}>
                  <span className="mini">
                    {p.img && <img src={encodeURI(p.img)} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
                    {p.icono}
                  </span>
                  <div className="info">
                    <b>{p.nombre}</b>
                    <small>{[p.marca, opc].filter(Boolean).join(" • ")}</small>
                    {detalle && <small>Tema: {detalle}</small>}
                    <div className="cant">
                      <button onClick={() => cambiar(p.id, opc, -1, detalle)} aria-label="Quitar uno">−</button>
                      <span>{cant}</span>
                      <button onClick={() => cambiar(p.id, opc, 1, detalle)} aria-label="Agregar uno">+</button>
                    </div>
                  </div>
                  <button className="quitar" onClick={() => quitar(p.id, opc, detalle)} aria-label="Eliminar producto">🗑️</button>
                </li>
              ))}
            </ul>
            <div className="drawer-pie">
              <input
                value={cliente}
                onChange={(e) => setCliente(e.target.value)}
                placeholder="Tu nombre (opcional)"
              />
              <textarea
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                placeholder="Notas o indicaciones (opcional)"
                rows={2}
              />
              <div className="total"><span>Total de artículos</span><b>{totalItems}</b></div>
              <a className="btn btn-verde btn-full" href={wa(mensajeCarrito)} target="_blank" rel="noreferrer">
                📲 Enviar pedido por WhatsApp
              </a>
              <button className="vaciar" onClick={vaciar}>Vaciar carrito</button>
            </div>
          </>
        )}
      </aside>

      {aviso && <div className="toast">{aviso}</div>}

      {/* Chat flotante */}
      <a className="chat" href={wa("Hola, quiero cotizar sin compromiso.")} target="_blank" rel="noreferrer">
        <span className="pill"><i /> En línea • <b>Cotiza aquí sin compromiso</b></span>
        <span className="chat-btn">💬</span>
      </a>

      {mostrarArriba && (
        <button className="subir" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Subir">↑</button>
      )}
    </div>
  );
}
