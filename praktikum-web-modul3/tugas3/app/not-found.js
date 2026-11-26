import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-pink-100 bg-white px-6 text-center">
      <span className="text-7xl">🎞️</span>

      <h1 className="mt-6 text-6xl font-extrabold text-rose-600">404</h1>

      <h2 className="mt-3 text-2xl font-extrabold text-rose-950">
        Movie Not Found!
      </h2>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
        Maaf, film yang kamu cari tidak ditemukan dalam koleksi CineScope.
        Silakan kembali dan temukan film menarik lainnya.
      </p>

      <Link
        href="/film"
        className="mt-7 rounded-xl bg-rose-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
      >
        Kembali ke Movie Collection →
      </Link>
    </div>
  );
}
