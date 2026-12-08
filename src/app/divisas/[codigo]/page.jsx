import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarMoneda } from "@/lib/monedas";
import { getTipo } from "@/lib/frankfurter";
import Conversor from "./Conversor";

export default async function FichaPage({ params }) {
  const { codigo } = await params;

  const moneda = buscarMoneda(codigo);
  if (!moneda) {
    notFound(); // not-found.jsx
  }

  const tipo = await getTipo(moneda.codigo);

  return (
    <>
      <Link href="/divisas" className="text-blue-600 hover:underline">
        ← Todas las divisas
      </Link>

      <article className="bg-white rounded-xl shadow-sm p-6 mt-4">
        <h2 className="text-xl font-bold">{moneda.nombre}</h2>
        <p className="text-4xl font-bold text-blue-600 mt-4 mb-2">
          1 EUR = {tipo.rate} {moneda.codigo.toUpperCase()}
        </p>
        <p className="text-sm text-gray-500 mb-6">Tipo del {tipo.date}</p>

        <Conversor codigo={moneda.codigo} />
      </article>
    </>
  );
}
