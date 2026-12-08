"use client"; // Client Component

export default function Error({ reset }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <p className="text-red-600 mb-4">
        No se pudieron cargar los tipos de cambio. Inténtalo de nuevo.
      </p>
      <button onClick={reset} className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700">Reintentar</button>
    </div>
  );
}
