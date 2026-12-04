"use client";

import { useEffect, useState } from "react";

const daftarGambar = [
  "rose",
  "tulip",
  "sunflower",
  "common-daisy",
  "lily",
  "orchid",
  "daffodil",
  "carnation",
  "chrysanthemum",
  "peony",
  "marigold",
  "lavender",
  "iris",
  "common-poppy",
  "hydrangea",
  "sweet-violet",
  "jasmine",
  "hyacinth",
  "gardenia",
  "dahlia",
  "gladiolus",
  "forget-me-not",
  "camellia",
  "anemone",
  "aster",
  "buttercup",
  "snapdragon",
  "cosmos",
  "zinnia",
  "sacred-lotus",
];

// Menentukan foto berdasarkan nama bunga
function getGambarBunga(bunga) {
  const nama = bunga.nama.toLowerCase();

  if (nama.includes("mawar") || nama.includes("rose")) {
    return "/rose.jpg";
  }

  if (nama.includes("matahari") || nama.includes("sunflower")) {
    return "/sunflower.jpg";
  }

  if (nama.includes("tulip")) {
    return "/tulip.jpg";
  }

  const gambarTersimpan = bunga.gambar?.replace(/^\/images\//, "/");

  if (gambarTersimpan) {
    return gambarTersimpan;
  }

  const gambar = daftarGambar.find((item) =>
    nama.includes(item.replaceAll("-", " ")),
  );

  return gambar ? `/${gambar}.jpg` : "/rose.jpg";
}

export default function BungaClient() {
  const [daftarBunga, setDaftarBunga] = useState([]);
  const [nama, setNama] = useState("");
  const [jenis, setJenis] = useState("");
  const [warna, setWarna] = useState("");
  const [harga, setHarga] = useState("");
  const [gambar, setGambar] = useState("rose");
  const [cari, setCari] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  // Mengambil data bunga dari API
  async function muatBunga() {
    setLoading(true);
    setPesanError("");

    try {
      const res = await fetch("/api/bunga");
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.pesan || "Gagal memuat data bunga.");
      }

      setDaftarBunga(json.data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatBunga();
  }, []);

  // Menambahkan atau memperbarui bunga
  async function handleSimpan(e) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    try {
      const url = editingId ? `/api/bunga/${editingId}` : "/api/bunga";

      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          jenis,
          warna,
          harga: Number(harga),
          gambar: `/${gambar}.jpg`,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.pesan || "Gagal menyimpan data bunga.");
      }

      setPesanSukses(json.pesan);
      resetForm();
      await muatBunga();
    } catch (error) {
      setPesanError(error.message);
    }
  }

  // Mengedit data bunga
  function handleEdit(bunga) {
    setEditingId(bunga.id);
    setNama(bunga.nama);
    setJenis(bunga.jenis);
    setWarna(bunga.warna);
    setHarga(String(bunga.harga));

    const namaGambar = getGambarBunga(bunga)
      .replace("/", "")
      .replace(".jpg", "");

    setGambar(namaGambar);
    setPesanError("");
    setPesanSukses("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Mengubah status bunga
  async function handleToggleStatus(bunga) {
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch(`/api/bunga/${bunga.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tersedia: !bunga.tersedia,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.pesan || "Gagal mengubah status bunga.");
      }

      setPesanSukses(json.pesan);
      await muatBunga();
    } catch (error) {
      setPesanError(error.message);
    }
  }

  // Menghapus bunga
  async function handleHapus(id) {
    const yakin = window.confirm(
      "Apakah kamu yakin ingin menghapus bunga ini?",
    );

    if (!yakin) return;

    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch(`/api/bunga/${id}`, {
        method: "DELETE",
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.pesan || "Gagal menghapus bunga.");
      }

      setPesanSukses(json.pesan);
      await muatBunga();
    } catch (error) {
      setPesanError(error.message);
    }
  }

  // Mengosongkan form
  function resetForm() {
    setNama("");
    setJenis("");
    setWarna("");
    setHarga("");
    setGambar("rose");
    setEditingId(null);
  }

  // Pencarian
  const hasilPencarian = daftarBunga.filter((bunga) =>
    bunga.nama.toLowerCase().includes(cari.toLowerCase()),
  );

  const totalTersedia = daftarBunga.filter((bunga) => bunga.tersedia).length;

  return (
    <main className="min-h-screen bg-pink-50 px-5 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* HEADER */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-pink-600">
              FLOWER CATALOG MANAGEMENT
            </p>

            <h1 className="mt-2 text-4xl font-bold text-pink-900">
              Bloomify 🌷
            </h1>

            <p className="mt-2 text-gray-600">
              Temukan keindahan dan keunikan berbagai jenis bunga.
            </p>
          </div>

          <a
            href="/inspirasi"
            className="rounded-xl border border-pink-300 bg-white px-5 py-3 font-semibold text-pink-700 hover:bg-pink-100"
          >
            Lihat Inspirasi Bunga →
          </a>
        </header>

        {/* RINGKASAN */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
            <p className="text-gray-500">Total Bunga</p>
            <h2 className="mt-2 text-3xl font-bold text-pink-800">
              {daftarBunga.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
            <p className="text-gray-500">Bunga Tersedia</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {totalTersedia}
            </h2>
          </div>

          <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
            <p className="text-gray-500">Bunga Habis</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {daftarBunga.length - totalTersedia}
            </h2>
          </div>
        </section>

        {/* FORM */}
        <section className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-pink-900">
            {editingId ? "Edit Data Bunga" : "Tambah Bunga Baru"} 🌸
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Lengkapi informasi bunga yang ingin dikelola.
          </p>

          <form onSubmit={handleSimpan} className="mt-5 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Nama bunga"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
                className="rounded-xl border border-pink-200 px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300"
              />

              <input
                type="text"
                placeholder="Jenis bunga"
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
                required
                className="rounded-xl border border-pink-200 px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300"
              />

              <input
                type="text"
                placeholder="Warna bunga"
                value={warna}
                onChange={(e) => setWarna(e.target.value)}
                required
                className="rounded-xl border border-pink-200 px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300"
              />

              <input
                type="number"
                placeholder="Harga bunga (Rp)"
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                min="1"
                required
                className="rounded-xl border border-pink-200 px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300"
              />

              <select
                value={gambar}
                onChange={(e) => setGambar(e.target.value)}
                className="rounded-xl border border-pink-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300 md:col-span-2"
              >
                {daftarGambar.map((item) => (
                  <option key={item} value={item}>
                    {item
                      .replaceAll("-", " ")
                      .replace(/\b\w/g, (huruf) => huruf.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-xl bg-pink-700 px-6 py-3 font-semibold text-white hover:bg-pink-800"
              >
                {editingId ? "Simpan Perubahan" : "+ Tambah Bunga"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-600"
                >
                  Batal Edit
                </button>
              )}
            </div>
          </form>
        </section>

        {/* PESAN */}
        {pesanError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {pesanError}
          </div>
        )}

        {pesanSukses && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
            {pesanSukses}
          </div>
        )}

        {/* PENCARIAN */}
        <section>
          <h2 className="mb-4 text-2xl font-bold text-pink-900">
            Koleksi Bunga Kami 🌺
          </h2>

          <input
            type="text"
            placeholder="Cari nama bunga..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="w-full rounded-xl border border-pink-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300"
          />
        </section>

        {/* KARTU BUNGA */}
        {loading ? (
          <p className="text-center text-pink-700">
            Sedang memuat data bunga...
          </p>
        ) : hasilPencarian.length === 0 ? (
          <p className="rounded-xl bg-white p-8 text-center text-gray-500">
            Tidak ada bunga yang ditemukan.
          </p>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hasilPencarian.map((bunga) => (
              <article
                key={bunga.id}
                className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={getGambarBunga(bunga)}
                  alt={bunga.nama}
                  className="h-56 w-full object-cover"
                />

                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
                      {bunga.jenis}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        bunga.tersedia
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {bunga.tersedia ? "Tersedia" : "Habis"}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-pink-900">
                    {bunga.nama}
                  </h3>

                  <p className="text-sm text-gray-500">Warna: {bunga.warna}</p>

                  <p className="text-lg font-bold text-pink-700">
                    Rp {Number(bunga.harga).toLocaleString("id-ID")}
                  </p>

                  <div className="flex flex-wrap gap-2 border-t border-pink-100 pt-4">
                    <button
                      onClick={() => handleEdit(bunga)}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleToggleStatus(bunga)}
                      className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700 hover:bg-orange-100"
                    >
                      Ubah Status
                    </button>

                    <button
                      onClick={() => handleHapus(bunga.id)}
                      className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* FOOTER */}
        <footer className="border-t border-pink-200 pt-6 text-center text-sm text-gray-500">
          © 2026 Bloomify - Flower Catalog Management 🌷
        </footer>
      </div>
    </main>
  );
}
