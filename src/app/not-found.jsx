import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white rounded-xl shadow-sm p-10 text-center">
      <h1 className="text-3xl font-bold mb-4">No encontrado</h1>
      <p className="text-gray-600 mb-6">
        La página o la moneda que buscas no existe.
      </p>
      <Link href="/divisas" className="text-blue-600 hover:underline">
        ← Volver a divisas
      </Link>
    </section>
  );
}

