import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "CineScope - Movie Discovery",
  description: "Temukan berbagai film menarik melalui CineScope.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>

        <footer className="mt-12 border-t border-pink-100 bg-white px-6 py-7 text-center">
          <p className="font-extrabold text-rose-800">🎬 CineScope.</p>

          <p className="mt-2 text-sm text-rose-500">
            Discover Movies. Explore Stories. Enjoy Every Moment.
          </p>

          <p className="mt-2 text-xs text-rose-400">
            © 2026 CineScope — Modul 3 Praktikum Pemrograman Web
          </p>
        </footer>
      </body>
    </html>
  );
}
