import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Observatorio de divisas",
  description: "Tipos de cambio oficiales frente al euro",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-white shadow-sm">
          <nav className="max-w-3xl mx-auto p-4 flex items-center gap-6">
            <Link href="/" className="text-lg font-bold text-blue-600">
              Observatorio de divisas
            </Link>
            <Link href="/divisas" className="hover:text-blue-600">Divisas</Link>
          </nav>
        </header>

        <main className="max-w-3xl mx-auto p-6">{children}</main>

        <footer className="text-center text-sm text-gray-500 p-6">Datos de tipos de cambio: Frankfurter</footer>
      </body>
    </html>
  );
}
