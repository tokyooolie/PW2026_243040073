export default function FilmLayout({ children }) {
  return (
    <section className="space-y-7">
      <div className="rounded-2xl border border-pink-200 bg-pink-50 p-5">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🍿</span>

          <div>
            <h2 className="font-bold text-rose-900">
              Welcome to Movie Collection!
            </h2>

            <p className="mt-1 text-sm leading-relaxed text-rose-700">
              Jelajahi koleksi film pilihan CineScope. Temukan informasi,
              rating, genre, dan detail setiap film.
            </p>
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
