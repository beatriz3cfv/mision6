import Link from "next/link";
import { monedas } from "@/lib/monedas";
import { getTiposHoy } from "@/lib/frankfurter";

export default async function DivisasPage() {
  const tipos = await getTiposHoy();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {monedas.map((m) => {
        const tipo = tipos.find((t) => t.quote === m.codigo.toUpperCase());
        return (
          <Link
            key={m.codigo} href={`/divisas/${m.codigo}`}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md"
          >
            <p className="text-sm font-semibold text-blue-600">
              {m.codigo.toUpperCase()}
            </p>
            <p className="text-gray-500">{m.nombre}</p>
            <p className="text-2xl font-bold mt-2">{tipo ? tipo.rate : "—"}</p>
          </Link>
        );
      })}
    </div>
  );
}
