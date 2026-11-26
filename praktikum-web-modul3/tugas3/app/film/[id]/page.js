import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarFilm } from "@/data/film";
import TombolFavorit from "@/components/TombolFavorit";

export function generateStaticParams() {
  return daftarFilm.map((film) => ({
    id: film.id,
  }));
}

export default async function DetailFilmPage({ params }) {
  const { id } = await params;

  const film = daftarFilm.find((item) => item.id === id);

  if (!film) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* TOMBOL KEMBALI */}
      <Link
        href="/film"
        className="inline-block text-sm font-semibold text-rose-700 hover:underline"
      >
        ← Kembali ke Movie Collection
      </Link>

      {/* DETAIL FILM */}
      <article className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm">
        {/* POSTER */}
        <div className="flex justify-center overflow-hidden bg-pink-50 p-6 md:p-8">
          <img
            src={film.poster}
            alt={`Poster ${film.judul}`}
            className="max-h-[520px] w-auto max-w-full rounded-xl object-contain shadow-lg"
          />
        </div>

        {/* INFORMASI FILM */}
        <div className="p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-pink-100 px-4 py-2 text-xs font-bold text-rose-700">
              {film.genre}
            </span>

            <span className="rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
              ★ {film.rating} / 10
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-rose-950 md:text-4xl">
            {film.judul}
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {film.tahun} · {film.durasi}
          </p>

          {/* INFORMASI TAMBAHAN */}
          <div className="mt-7 grid gap-4 rounded-2xl bg-pink-50 p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase text-rose-400">
                Sutradara
              </p>

              <p className="mt-1 font-bold text-rose-950">{film.sutradara}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-rose-400">
                Tahun Rilis
              </p>

              <p className="mt-1 font-bold text-rose-950">{film.tahun}</p>
            </div>
          </div>

          {/* SINOPSIS */}
          <section className="mt-8">
            <h2 className="text-xl font-extrabold text-rose-950">
              Sinopsis Film
            </h2>

            <p className="mt-3 leading-relaxed text-slate-600">
              {film.deskripsi}
            </p>
          </section>

          {/* FAVORIT */}
          <div className="mt-8 border-t border-pink-100 pt-7">
            <TombolFavorit judul={film.judul} />
          </div>
        </div>
      </article>
    </div>
  );
}
