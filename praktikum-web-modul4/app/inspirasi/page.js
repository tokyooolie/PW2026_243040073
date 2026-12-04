import Link from "next/link";

export default async function HalamanInspirasi() {
  const res = await fetch("https://gratisapi.com/api/flowers/index", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data bunga dari API publik.");
  }

  const hasil = await res.json();
  const daftarBunga = hasil.results;

  if (!Array.isArray(daftarBunga)) {
    throw new Error("Format data bunga tidak sesuai.");
  }

  // Mengubah nama bunga menjadi nama file gambar
  function alamatGambar(nama) {
    const namaFile = nama
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    return `/${namaFile}.jpg`;
  }

  return (
    <main className="min-h-screen bg-pink-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-pink-800">
              Inspirasi Bunga 🌷
            </h1>

            <p className="mt-2 text-sm text-gray-600">
              Mengenal berbagai jenis bunga
            </p>
          </div>

          <Link
            href="/"
            className="rounded-lg bg-pink-700 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-800"
          >
            Kembali ke Bloomify
          </Link>
        </div>

        {/* INFORMASI API */}
        <div className="rounded-xl border border-pink-200 bg-white p-4">
          <p className="text-sm text-gray-600">Welcome to Bloomify!</p>

          <p className="mt-1 text-xs text-gray-500">
            Total data bunga: {hasil.count}
          </p>
        </div>

        {/* DAFTAR INSPIRASI BUNGA */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftarBunga.map((bunga) => (
            <article
              key={bunga.id}
              className="overflow-hidden rounded-2xl border border-pink-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* FOTO BUNGA */}
              <img
                src={alamatGambar(bunga.name)}
                alt={bunga.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase text-pink-600">
                    {bunga.color}
                  </span>

                  <span className="rounded-full bg-pink-100 px-3 py-1 text-xs text-pink-700">
                    {bunga.bloom_season}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold text-pink-800">
                  {bunga.name}
                </h2>

                <p className="mt-1 text-sm italic text-gray-500">
                  {bunga.scientific_name}
                </p>

                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  <p>
                    <strong>Family:</strong> {bunga.family}
                  </p>

                  <p>
                    <strong>Warna:</strong> {bunga.color}
                  </p>

                  <p>
                    <strong>Musim Mekar:</strong> {bunga.bloom_season}
                  </p>

                  <p>
                    <strong>Makna:</strong> {bunga.meaning}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <footer className="border-t border-pink-200 pt-5 text-center text-sm text-gray-500">
          © 2026 Bloomify - Flower Inspiration 🌷
        </footer>
      </div>
    </main>
  );
}
