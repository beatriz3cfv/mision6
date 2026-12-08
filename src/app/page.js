import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Observatorio de divisas</h1>
      <p className="mb-4">
        Consulta el tipo de cambio oficial de las principales monedas frente al
        euro y convierte cantidades al instante.
      </p>
      <Link href="/divisas" className="text-blue-600 underline">
        Ver divisas
      </Link>
    </section>
  );
}
