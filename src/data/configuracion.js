import { HORARIOS, WHATSAPP } from "./tienda.js";

export const ANIO_ACTUAL = new Date().getFullYear();

export const wa = (texto) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export function estaAbierto(ahora) {
  const horario = ahora.getDay() === 0 ? HORARIOS[1] : HORARIOS[0];
  const minutos = ahora.getHours() * 60 + ahora.getMinutes();
  return minutos >= horario.inicio && minutos < horario.fin;
}

export const ESTADO_ABIERTO_INICIAL = estaAbierto(new Date());
