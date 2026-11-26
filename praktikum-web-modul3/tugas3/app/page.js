import Link from "next/link";
import { daftarFilm } from "@/data/film";

export default function HomePage() {
  const filmPilihan = daftarFilm.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-950 via-red-800 to-pink-600 px-8 py-16 text-white md:px-14">
        <div className="absolute -right-10 -top-16 text-[200px] opacity-10">
          🎬
        </div>

        <div className="relative max-w-2xl">
          <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-pink-100">
            YOUR MOVIE DISCOVERY PLATFORM
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-6xl">
            Discover Your Next
            <span className="block text-pink-200">Favorite Movie.</span>
          </h1>

          <p className="mt-5 max-w-lg leading-relaxed text-pink-100">
            Temukan film terbaik dari berbagai genre. Jelajahi cerita, nikmati
            petualangan, dan temukan film yang sesuai dengan seleramu bersama
            CineScope.
          </p>

          <Link
            href="/film"
            className="mt-8 inline-block rounded-xl bg-white px-7 py-3 font-bold text-rose-700 transition hover:bg-pink-100"
          >
            Jelajahi Film →
          </Link>
        </div>
      </section>

      {/* STATISTIK */}
      <section className="grid grid-cols-3 gap-3">
        {[
          { angka: "06+", label: "Pilihan Film" },
          { angka: "05+", label: "Genre Film" },
          { angka: "∞", label: "Cerita Menarik" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm"
          >
            <h2 className="text-2xl font-extrabold text-rose-600">
              {item.angka}
            </h2>

            <p className="mt-1 text-xs text-rose-400 sm:text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      {/* FILM PILIHAN */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-rose-500">
              Handpicked for you
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-rose-950">
              Film Pilihan
            </h2>
          </div>

          <Link
            href="/film"
            className="text-sm font-bold text-rose-600 hover:underline"
          >
            Lihat Semua →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filmPilihan.map((film) => (
            <Link
              key={film.id}
              href={`/film/${film.id}`}
              className="group overflow-hidden rounded-2xl border border-pink-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100"
            >
              <div className="h-80 overflow-hidden bg-pink-50">
                <img
                  src={film.poster}
                  alt={`Poster ${film.judul}`}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-rose-600">
                    {film.genre}
                  </span>

                  <span className="text-sm font-bold text-amber-500">
                    ★ {film.rating}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-rose-950">
                  {film.judul}
                </h3>

                <p className="mt-1 text-sm text-rose-400">
                  {film.tahun} · {film.durasi}
                </p>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {film.ringkasan}
                </p>

                <p className="mt-4 text-sm font-bold text-rose-600">
                  Lihat Detail →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AJAKAN */}
      <section className="rounded-2xl border border-pink-100 bg-pink-50 p-8 text-center">
        <h2 className="text-2xl font-extrabold text-rose-950">
          Ready for Movie Night?
        </h2>

        <p className="mt-2 text-sm text-rose-600">
          Temukan film yang akan menjadi favoritmu berikutnya.
        </p>

        <Link
          href="/film"
          className="mt-5 inline-block rounded-xl bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
        >
          Explore Movies
        </Link>
      </section>
    </div>
  );
}
