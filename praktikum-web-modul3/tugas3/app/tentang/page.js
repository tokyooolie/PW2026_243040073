import Link from "next/link";

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-rose-700 to-pink-500 p-10 text-white">
        <p className="text-sm font-bold uppercase tracking-widest text-pink-100">
          About Us
        </p>

        <h1 className="mt-4 text-4xl font-extrabold">About CineScope.</h1>

        <p className="mt-5 max-w-2xl leading-relaxed text-pink-50">
          CineScope adalah platform katalog film yang dirancang untuk membantu
          pengguna menemukan berbagai film menarik dari beragam genre, tahun,
          dan cerita.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-pink-100 bg-white p-7 shadow-sm">
          <span className="text-4xl">🎯</span>

          <h2 className="mt-4 text-xl font-bold text-rose-950">Tujuan Kami</h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Menyediakan informasi film secara sederhana, menarik, dan mudah
            diakses sehingga pengguna dapat menemukan tontonan yang sesuai
            dengan minat mereka.
          </p>
        </div>

        <div className="rounded-2xl border border-pink-100 bg-white p-7 shadow-sm">
          <span className="text-4xl">✨</span>

          <h2 className="mt-4 text-xl font-bold text-rose-950">
            Fitur CineScope
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Menampilkan katalog film, informasi genre, rating, tahun rilis,
            durasi, sutradara, deskripsi, dan fitur favorit film.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-pink-100 bg-white p-8 text-center shadow-sm">
        <h2 className="text-2xl font-extrabold text-rose-950">
          Explore the World of Movies
        </h2>

        <p className="mt-3 text-sm text-slate-600">
          Setiap film memiliki cerita. Temukan ceritamu di CineScope.
        </p>

        <Link
          href="/film"
          className="mt-6 inline-block rounded-xl bg-rose-600 px-6 py-3 font-bold text-white transition hover:bg-rose-700"
        >
          Jelajahi Film
        </Link>
      </section>
    </div>
  );
}
