import Link from "next/link";
import { daftarFilm } from "@/data/film";

export default function KatalogFilmPage() {
  return (
    <div>
      {/* JUDUL HALAMAN */}
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-rose-500">
          Explore Collection
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-rose-950">
          Movie Collection
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Temukan berbagai film menarik dari koleksi CineScope.
        </p>
      </div>

      {/* DAFTAR FILM */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {daftarFilm.map((film) => (
          <div
            key={film.id}
            className="group overflow-hidden rounded-2xl border border-pink-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100"
          >
            {/* POSTER FILM */}
            <div className="h-80 overflow-hidden bg-pink-50">
              <img
                src={film.poster}
                alt={`Poster ${film.judul}`}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* INFORMASI FILM */}
            <div className="p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-rose-600">
                  {film.genre}
                </span>

                <span className="text-sm font-bold text-amber-500">
                  ★ {film.rating}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-extrabold text-rose-950">
                {film.judul}
              </h2>

              <p className="mt-1 text-xs text-rose-400">
                {film.tahun} · {film.durasi}
              </p>

              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {film.ringkasan}
              </p>

              <Link
                href={`/film/${film.id}`}
                className="mt-5 block rounded-xl bg-rose-600 py-3 text-center text-sm font-bold text-white transition hover:bg-rose-700"
              >
                Lihat Detail Film →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
