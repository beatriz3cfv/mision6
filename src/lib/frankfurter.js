import { monedas } from "./monedas";

const API = "https://api.frankfurter.dev/v2";

const opciones = { next: { revalidate: 3600 } };

export async function getTiposHoy() {
  const codigos = monedas.map((m) => m.codigo.toUpperCase()).join(",");
  const res = await fetch(`${API}/rates?base=EUR&quotes=${codigos}`, opciones);
  if (!res.ok) {
    throw new Error("No se pudieron obtener los tipos de cambio");
  }
  return res.json();
}


export async function getTipo(codigo) {
  const res = await fetch(`${API}/rate/EUR/${codigo.toUpperCase()}`, opciones);
  if (!res.ok) {
    throw new Error("No se pudo obtener el tipo de cambio");
  }
  return res.json();
}
