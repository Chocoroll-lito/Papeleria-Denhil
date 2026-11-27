export const CATEGORIAS = [
  ["todos","🛍️ Todos los productos"],
  ["escolar","📚 Papelería Escolar"],
  ["oficina","🗂️ Oficina & Archivo"],
  ["merceria","🎨 Mercería & Arte"],
  ["regalos","🎁 Regalos & Envolturas"],
  ["computo","🖥️ Internet & Cómputo"],
];

export const MARCAS = [
  {nombre: "BIC", logo: "/marcas/Plumas bic.jpeg"},
  {nombre: "Crayola", logo: "/marcas/Crayolas12.jpeg"},
  {nombre: "Prismacolor", logo: "/marcas/Colores prismas 12.jpeg"},
];

export const PRODUCTOS = [
  {
    id: 1,
    cat: "escolar",
    tag: "Escolar",
    marca: "",
    nombre: "Cuadernos Profesionales",
    desc: "Tenemos cuadernos profesionales de todas las marcas. Elige el tipo de hoja: cuadro chico, cuadro grande, raya o blancos.",
    estado: "Surtido Inmediato",
    img: "/marcas/Cuadernos.jpeg",
    opcionesTitulo: "Tipo de hoja",
    opciones: ["Cuadro chico","Cuadro grande","Raya","Blancos"]
  },
  {
    id: 2,
    cat: "escolar",
    tag: "Escritura",
    marca: "BIC",
    nombre: "Plumas BIC (paquete de un solo color)",
    desc: "Paquetes de plumas BIC de un solo color. Elige azul, negro o rojo.",
    estado: "Disponible en tienda",
    img: "/marcas/Plumas bic.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Azul","Negro","Rojo"]
  },
  {
    id: 3,
    cat: "escolar",
    tag: "Escritura",
    marca: "BIC",
    nombre: "Plumas BIC (paquete de colores mixtos)",
    desc: "Paquetes de plumas BIC con colores mixtos.",
    estado: "Disponible en tienda",
    img: "/marcas/PLumascoloresbic.jpeg"
  },
  {
    id: 4,
    cat: "merceria",
    tag: "Arte",
    marca: "Prismacolor",
    nombre: "Colores Prismacolor",
    desc: "Cajas de colores Prismacolor. Elige la presentación de 12 o de 24 colores.",
    estado: "Surtido Inmediato",
    img: "/marcas/Colores prismas 12.jpeg",
    opcionesTitulo: "Presentación",
    opciones: ["12 colores","24 colores"]
  },
  {
    id: 5,
    cat: "merceria",
    tag: "Arte",
    marca: "Crayola",
    nombre: "Crayola",
    desc: "Cajas de colores Crayola. Elige la presentación de 12 o de 24 crayolas.",
    estado: "Surtido Inmediato",
    img: "/marcas/Crayolas12.jpeg",
    opcionesTitulo: "Presentación",
    opciones: ["12 crayolas","24 crayolas"]
  },
  {
    id: 6,
    cat: "escolar",
    tag: "Escritura",
    marca: "Maped",
    nombre: "Lápices Maped",
    desc: "Lápices de grafito Maped para escribir y dibujar.",
    estado: "Surtido Inmediato",
    img: "/marcas/lapicesmaped.jpeg",
    opcionesTitulo: "Dureza",
    opciones: ["HB","2B"]
  },
  {
    id: 7,
    cat: "escolar",
    tag: "Escritura",
    marca: "Stabilo",
    nombre: "Lápices de dibujo Stabilo",
    desc: "Lápices de dibujo Stabilo de trazo suave y uniforme.",
    estado: "Disponible en tienda",
    img: "/marcas/lapicesstabilo.jpeg",
    opcionesTitulo: "Dureza",
    opciones: ["HB","2B","4B"]
  },
  {
    id: 8,
    cat: "escolar",
    tag: "Útiles",
    marca: "Factis",
    nombre: "Goma de borrar Factis",
    desc: "Goma Factis que borra limpio sin dañar la hoja.",
    estado: "Surtido Inmediato",
    img: "/marcas/gomadeborrarfactis.jpeg"
  },
  {
    id: 9,
    cat: "escolar",
    tag: "Útiles",
    marca: "Pelikan",
    nombre: "Goma de borrar Pelikan",
    desc: "Goma Pelikan suave, borra sin manchar.",
    estado: "Surtido Inmediato",
    img: "/marcas/gomadeborrarpelikan.jpeg"
  },
  {
    id: 10,
    cat: "escolar",
    tag: "Pegamentos",
    marca: "Pritt",
    nombre: "Lápiz adhesivo Pritt",
    desc: "Adhesivo en barra Pritt, limpio y sin escurrir.",
    estado: "Surtido Inmediato",
    img: "/marcas/lapizadhesivopritt.webp",
    opcionesTitulo: "Tamaño",
    opciones: ["11 g","22 g","43 g"]
  },
  {
    id: 11,
    cat: "escolar",
    tag: "Pegamentos",
    marca: "Dixon",
    nombre: "Lápiz adhesivo Dixon",
    desc: "Adhesivo en barra Dixon para papel y cartulina.",
    estado: "Surtido Inmediato",
    img: "/marcas/lapizadhesivodixon.webp",
    opcionesTitulo: "Tamaño",
    opciones: ["8 g","21 g","40 g"]
  },
  {
    id: 12,
    cat: "escolar",
    tag: "Pegamentos",
    marca: "Top",
    nombre: "Lápiz adhesivo Top",
    desc: "Adhesivo en barra Top para trabajos escolares.",
    estado: "Surtido Inmediato",
    img: "/marcas/lapizadhesivotop.jpeg",
    opcionesTitulo: "Tamaño",
    opciones: ["8 g","21 g","40 g"]
  },
  {
    id: 13,
    cat: "escolar",
    tag: "Papel",
    marca: "",
    nombre: "Cartulina",
    desc: "Cartulinas para exposiciones, carteles y trabajos.",
    estado: "Surtido Inmediato",
    img: "/marcas/cartulina.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Blanca","Amarilla","Azul","Roja","Verde","Rosa","Negra"]
  },
  {
    id: 14,
    cat: "escolar",
    tag: "Papel",
    marca: "",
    nombre: "Monografías",
    desc: "Monografías escolares para tareas y exposiciones.",
    estado: "Disponible en tienda",
    img: "/marcas/monografias.webp",
    campoTexto: {
      etiqueta: "¿Qué tema estás buscando?",
      placeholder: "Ej. sistema solar o cuerpo humano",
    }
  },
  {
    id: 15,
    cat: "oficina",
    tag: "Archivo",
    marca: "",
    nombre: "Folder tamaño carta",
    desc: "Folders tamaño carta para organizar documentos.",
    estado: "Surtido Inmediato",
    img: "/marcas/foldercarta.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Manila","Azul","Rojo","Verde","Amarillo","Rosa"]
  },
  {
    id: 16,
    cat: "oficina",
    tag: "Archivo",
    marca: "",
    nombre: "Folder tamaño oficio",
    desc: "Folders tamaño oficio para organizar documentos.",
    estado: "Surtido Inmediato",
    img: "/marcas/folderoficio.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Manila","Azul","Rojo","Verde","Amarillo","Rosa"]
  },
  {
    id: 17,
    cat: "merceria",
    tag: "Arte",
    marca: "Politec",
    nombre: "Pintura acrílica Politec",
    desc: "Pintura acrílica Politec para madera, cartón y manualidades.",
    estado: "Disponible en tienda",
    img: "/marcas/pinturaacrilicapolitec.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Azul","Rojo","Verde","Amarillo","Rosa","Naranja","Negro"]
  },
  {
    id: 18,
    cat: "merceria",
    tag: "Arte",
    marca: "Vinci",
    nombre: "Pintura acrílica Vinci",
    desc: "Pintura acrílica Vinci de colores intensos.",
    estado: "Disponible en tienda",
    img: "/marcas/pinturaacrilicavinci.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Azul","Rojo","Verde","Amarillo","Rosa","Naranja","Negro"]
  },
  {
    id: 19,
    cat: "merceria",
    tag: "Manualidades",
    marca: "Pelikan",
    nombre: "Barra de plástico Pelikan",
    desc: "Barras de plástico Pelikan para modelar y manualidades.",
    estado: "Surtido Inmediato",
    img: "/marcas/plastilinapelikan.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Azul","Rojo","Verde","Amarillo","Rosa","Naranja","Negro"]
  },
  {
    id: 20,
    cat: "merceria",
    tag: "Manualidades",
    marca: "Makyco",
    nombre: "Barra de plastilina Makyco",
    desc: "Barras de plastilina Makyco para modelar y trabajos escolares.",
    estado: "Surtido Inmediato",
    img: "/marcas/plastilinamakyco.jpeg",
    opcionesTitulo: "Color",
    opciones: ["Azul","Rojo","Verde","Amarillo","Rosa","Naranja","Negro"]
  }
];
