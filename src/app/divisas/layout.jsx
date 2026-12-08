export default function DivisasLayout({ children }) {
  return (
    <section>
      <h1 className="text-3xl font-bold">Divisas</h1>
      <p className="text-gray-500 mb-6">Tipos de referencia frente al euro. Se actualizan cada hora.</p>

      {children}
    </section>
  );
}
