import Link from "next/link";

export default function Home() {
  return (
    <section className="bg-white rounded-xl shadow-sm p-10 text-center">
      <h1 className="text-3xl font-bold mb-4">Observatorio de divisas</h1>
      <p className="text-gray-600 mb-8">
        Consulta el tipo de cambio oficial de las principales monedas frente al euro y convierte cantidades al instante.
      </p>
      <Link
        href="/divisas"
        className="bg-blue-600 text-white rounded-lg px-6 py-3 hover:bg-blue-700"
      >
        Ver divisas
      </Link>
    </section>
  );
}