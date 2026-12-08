import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Observatorio de divisas",
  description: "Tipos de cambio oficiales frente al euro",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b">
          <nav className="max-w-3xl mx-auto p-4 flex gap-4">
            <Link href="/" className="font-bold">
              Observatorio de divisas
            </Link>
            <Link href="/divisas">Divisas</Link>
          </nav>
        </header>

        <main className="max-w-3xl mx-auto p-8">{children}</main>

        <footer className="max-w-3xl mx-auto p-4 text-sm text-gray-500">
          Datos de tipos de cambio: Frankfurter
        </footer>
      </body>
    </html>
  );
}
