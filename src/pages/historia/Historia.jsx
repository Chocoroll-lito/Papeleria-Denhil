import "./Historia.css";

export default function Historia({ fotos }) {
  return (
    <section id="nosotros" className="wrap historia">
      <div>
        <span className="chip chip-azul">♡ Corazón, familia y esfuerzo</span>
        <h2>Nuestra Historia: El sueño de crear un hogar para tus proyectos</h2>
        <p>
          Todo comenzó con la entrega y dedicación de su fundadora, quien con paciencia y maestría elaboraba forros artesanales
          cosidos a mano para cuadernos escolares. Con cada libreta forrada con esmero, nació el compromiso de acompañar a
          padres de familia, estudiantes y maestros en cada ciclo educativo.
        </p>
        <p>
          Hoy, Papelería Denhil sigue siendo ese espacio cercano donde no eres un número de orden, sino un vecino al que
          escuchamos y ayudamos a encontrar exactamente lo que necesita.
        </p>
        <div className="valores">
          <div>🤝<b>Trato Amable</b><small>Atención con paciencia</small></div>
          <div>👥<b>Vocación</b><small>Compromiso genuino</small></div>
          <div>🏘️<b>Comunidad</b><small>Impulso a la zona local</small></div>
        </div>
      </div>
      <div className="historia-foto">
        <div className="foto" style={fotos.historia ? { backgroundImage: `url("${encodeURI(fotos.historia)}")` } : undefined}>
          {!fotos.historia && <span>📚</span>}
        </div>
        <blockquote>
          “Desde el primer cuaderno forrado a mano, nuestro compromiso siempre ha sido servir a cada familia con esmero.”
          <cite>— Familia Denhil</cite>
        </blockquote>
      </div>
    </section>
  );
}
