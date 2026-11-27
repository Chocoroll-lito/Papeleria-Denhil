import "./Inicio.css";

export default function Inicio({ irA, fotos }) {
  return (
    <section id="inicio" className="hero">
      <div className="wrap hero-in">
        <div>
          <span className="chip chip-naranja">Comercio local con tradición y confianza familiar</span>
          <h1>¡Bienvenidos a <span>Papelería Denhil</span>!</h1>
          <p className="lead">
            Todo lo que necesitas para tu escuela, oficina y proyectos personales, con la calidez y el servicio que mereces.
            Desde listas escolares completas hasta impresiones express y trámites digitales.
          </p>
          <div className="pagos">
            <b>💳 Aceptamos efectivo, tarjetas y vales</b>
            <span>Sin comisiones sorpresa en compras escolares</span>
          </div>
          <div className="botones">
            <button className="btn btn-azul" onClick={() => irA("productos")}>📦 Explorar Productos</button>
            <button className="btn btn-borde" onClick={() => irA("imprimir")}>🖨️ Enviar archivos a imprimir</button>
          </div>
        </div>
        <div className="hero-foto">
          <div className="foto" style={fotos.tienda ? { backgroundImage: `url("${encodeURI(fotos.tienda)}")` } : undefined}>
            {!fotos.tienda && <span>🏪</span>}
          </div>
          <div className="foto-pie">
            <div><b>Tienda Física Activa</b><small>Mostrador y atención directa</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}
