"use client";

import { useEffect, useState } from "react";

const KATEGORI_LIST = ["Semua", "Kopi", "Non-Kopi", "Camilan"];

export default function KatalogMenuClient() {
  const [daftarMenu, setDaftarMenu] = useState([]);
  const [cari, setCari] = useState("");
  const [filterKategori, setFilterKategori] = useState("Semua");

  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Kopi");
  const [harga, setHarga] = useState("");

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");

  // State untuk edit harga
  const [editHargaId, setEditHargaId] = useState(null);
  const [hargaBaru, setHargaBaru] = useState("");

  // Mengambil data menu dari API
  async function muatMenu(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError("");

    try {
      const params = new URLSearchParams();

      if (kata.trim()) {
        params.set("cari", kata.trim());
      }

      if (kat !== "Semua") {
        params.set("kategori", kat);
      }

      const res = await fetch(`/api/menu?${params.toString()}`);

      if (!res.ok) {
        throw new Error("Gagal memuat daftar menu.");
      }

      const json = await res.json();
      setDaftarMenu(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Mengambil data awal saat halaman dibuka
  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch("/api/menu");

        if (!res.ok) {
          throw new Error("Gagal memuat daftar menu.");
        }

        const json = await res.json();
        setDaftarMenu(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }

    ambilAwal();
  }, []);

  // Menambahkan menu baru (POST)
  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");

    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          kategori,
          harga: Number(harga),
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menambahkan menu.");
        return;
      }

      setNama("");
      setHarga("");

      await muatMenu(cari, filterKategori);
    } catch {
      setPesanError("Terjadi kesalahan saat menambahkan menu.");
    }
  }

  // Mengubah status tersedia atau habis (PATCH)
  async function handleToggleStatus(menu) {
    setPesanError("");

    try {
      const res = await fetch(`/api/menu/${menu.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tersedia: !menu.tersedia,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setPesanError(json.pesan || "Gagal mengubah status menu.");
        return;
      }

      await muatMenu(cari, filterKategori);
    } catch {
      setPesanError("Terjadi kesalahan saat mengubah status.");
    }
  }

  // Menghapus menu (DELETE)
  async function handleHapus(id) {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus menu ini?",
    );

    if (!konfirmasi) return;

    setPesanError("");

    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: "DELETE",
      });

      const json = await res.json();

      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menghapus menu.");
        return;
      }

      await muatMenu(cari, filterKategori);
    } catch {
      setPesanError("Terjadi kesalahan saat menghapus menu.");
    }
  }

  // Mengubah harga menu (PATCH) - Latihan 1
  async function handleEditHarga(id) {
    const harga = Number(hargaBaru);

    if (!hargaBaru || harga <= 0) {
      setPesanError("Harga harus lebih dari 0.");
      return;
    }

    setPesanError("");

    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          harga: harga,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        setPesanError(json.pesan || "Gagal mengubah harga.");
        return;
      }

      setEditHargaId(null);
      setHargaBaru("");

      await muatMenu(cari, filterKategori);
    } catch {
      setPesanError("Terjadi kesalahan saat mengubah harga.");
    }
  }

  const totalTersedia = daftarMenu.filter((menu) => menu.tersedia).length;

  const totalHabis = daftarMenu.length - totalTersedia;

  return (
    <div className="space-y-6">
      {/* Judul dan Ringkasan Menu */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Manajemen Menu KopiKampus
          </h1>

          <p className="text-sm text-stone-600">
            Kelola daftar minuman dan camilan melalui Route Handler /api/menu.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-stone-900">
              {daftarMenu.length}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              TOTAL MENU
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-stone-900">
              {totalTersedia}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              TERSEDIA
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-stone-900">{totalHabis}</div>
            <div className="text-[11px] font-semibold text-stone-500">
              HABIS
            </div>
          </div>
        </div>
      </div>

      {/* Form Tambah Menu */}
      <form
        onSubmit={handleTambah}
        className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-stone-900">
          Tambah Menu Baru (POST /api/menu)
        </h2>

        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama menu (mis. Matcha Latte)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          >
            <option value="Kopi">Kopi</option>
            <option value="Non-Kopi">Non-Kopi</option>
            <option value="Camilan">Camilan</option>
          </select>

          <input
            type="number"
            placeholder="Harga (Rp)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#795548] px-4 py-2 text-sm font-semibold text-white hover:bg-[#604438]"
          >
            + Simpan Menu
          </button>
        </div>
      </form>

      {/* Pencarian dan Filter Kategori */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama menu, misalnya latte atau matcha..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                muatMenu(cari, filterKategori);
              }
            }}
            className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />

          <button
            type="button"
            onClick={() => muatMenu(cari, filterKategori)}
            className="rounded-lg bg-[#795548] px-4 py-2 text-sm font-semibold text-white hover:bg-[#604438]"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatMenu(cari, kat);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterKategori === kat
                  ? "border-[#795548] bg-[#795548] text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {/* Pesan Error */}
      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Menu */}
      {loading ? (
        <p className="text-sm text-stone-500">Memuat data dari /api/menu...</p>
      ) : daftarMenu.length === 0 ? (
        <p className="text-sm text-stone-500">Tidak ada menu yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarMenu.map((menu) => (
            <div
              key={menu.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-stone-500">
                    {menu.kategori}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      menu.tersedia
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {menu.tersedia ? "Tersedia" : "Habis"}
                  </span>
                </div>

                <h3 className="mt-1 text-base font-bold text-stone-900">
                  {menu.nama}
                </h3>

                <p className="text-sm font-semibold text-stone-700">
                  Rp {menu.harga.toLocaleString("id-ID")}
                </p>
              </div>

              {/* Tombol Aksi Menu */}
              <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(menu)}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  {menu.tersedia
                    ? "Tandai Habis (PATCH)"
                    : "Tandai Tersedia (PATCH)"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditHargaId(editHargaId === menu.id ? null : menu.id);
                    setHargaBaru(String(menu.harga));
                    setPesanError("");
                  }}
                  className="rounded-lg border border-amber-300 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-50"
                >
                  Edit Harga (PATCH)
                </button>

                <button
                  type="button"
                  onClick={() => handleHapus(menu.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>

              {/* Form Edit Harga */}
              {editHargaId === menu.id && (
                <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                  <label className="text-sm font-semibold text-stone-800">
                    Masukkan Harga Baru (Rp)
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={hargaBaru}
                    onChange={(e) => setHargaBaru(e.target.value)}
                    placeholder="Contoh: 25000"
                    className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
                  />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditHarga(menu.id)}
                      className="rounded-lg bg-green-700 px-4 py-2 text-xs font-semibold text-white hover:bg-green-800"
                    >
                      Simpan Harga
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditHargaId(null);
                        setHargaBaru("");
                      }}
                      className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
