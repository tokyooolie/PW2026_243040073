import { NextResponse } from "next/server";
import { getSemuaBunga, setSemuaBunga } from "@/lib/bungaStore";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = searchParams.get("cari")?.toLowerCase() || "";
  const jenis = searchParams.get("jenis")?.toLowerCase() || "";

  let data = getSemuaBunga();

  if (cari) {
    data = data.filter((bunga) => bunga.nama.toLowerCase().includes(cari));
  }

  if (jenis) {
    data = data.filter((bunga) => bunga.jenis.toLowerCase().includes(jenis));
  }

  return NextResponse.json({
    total: data.length,
    data,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { nama, jenis, warna, harga, gambar } = body;

    if (
      !nama?.trim() ||
      !jenis?.trim() ||
      !warna?.trim() ||
      harga === undefined ||
      harga === null ||
      harga === "" ||
      !Number.isFinite(Number(harga)) ||
      Number(harga) <= 0
    ) {
      return NextResponse.json(
        {
          pesan:
            "Data tidak valid. Nama, jenis, warna, dan harga wajib diisi dengan benar.",
        },
        { status: 400 },
      );
    }

    const daftarBunga = getSemuaBunga();

    const bungaBaru = {
      id: daftarBunga.length
        ? Math.max(...daftarBunga.map((b) => Number(b.id))) + 1
        : 1,
      nama: nama.trim(),
      jenis: jenis.trim(),
      warna: warna.trim(),
      harga: Number(harga),
      tersedia: true,
      gambar:
        typeof gambar === "string" && gambar.startsWith("/")
          ? gambar
          : "/images/rose.jpg",
    };

    setSemuaBunga([...daftarBunga, bungaBaru]);

    return NextResponse.json(
      {
        pesan: "Bunga berhasil ditambahkan.",
        data: bungaBaru,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format data JSON tidak valid." },
      { status: 400 },
    );
  }
}
