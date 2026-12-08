export const monedas = [
  { codigo: "usd", nombre: "Dólar estadounidense" },
  { codigo: "gbp", nombre: "Libra esterlina" },
  { codigo: "jpy", nombre: "Yen japonés" },
  { codigo: "chf", nombre: "Franco suizo" },
  { codigo: "cny", nombre: "Yuan chino" },
  { codigo: "cad", nombre: "Dólar canadiense" },
  { codigo: "aud", nombre: "Dólar australiano" },
  { codigo: "mxn", nombre: "Peso mexicano" },
  { codigo: "brl", nombre: "Real brasileño" },
];

export function buscarMoneda(codigo) {
  if (typeof codigo !== "string") return undefined;
  return monedas.find((m) => m.codigo === codigo.toLowerCase());
}
