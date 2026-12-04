import { NextResponse } from "next/server";
import { getSemuaBunga, setSemuaBunga } from "@/lib/bungaStore";

export async function GET(request, { params }) {
  const { id } = await params;
  const bunga = getSemuaBunga().find((item) => String(item.id) === String(id));

  if (!bunga) {
    return NextResponse.json(
      { pesan: "Bunga dengan ID tersebut tidak ditemukan." },
      { status: 404 },
    );
  }

  return NextResponse.json({ data: bunga });
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const daftarBunga = getSemuaBunga();

    const index = daftarBunga.findIndex(
      (item) => String(item.id) === String(id),
    );

    if (index === -1) {
      return NextResponse.json(
        { pesan: "Bunga dengan ID tersebut tidak ditemukan." },
        { status: 404 },
      );
    }

    const body = await request.json();
    const dataDiizinkan = [
      "nama",
      "jenis",
      "warna",
      "harga",
      "tersedia",
      "gambar",
    ];

    if (
      Object.keys(body).length === 0 ||
      Object.keys(body).some((key) => !dataDiizinkan.includes(key))
    ) {
      return NextResponse.json(
        {
          pesan:
            "Data perubahan kosong atau memiliki kolom yang tidak diizinkan.",
        },
        { status: 400 },
      );
    }

    if (
      ("nama" in body &&
        (typeof body.nama !== "string" || !body.nama.trim())) ||
      ("jenis" in body &&
        (typeof body.jenis !== "string" || !body.jenis.trim())) ||
      ("warna" in body &&
        (typeof body.warna !== "string" || !body.warna.trim())) ||
      ("harga" in body &&
        (!Number.isFinite(Number(body.harga)) || Number(body.harga) <= 0)) ||
      ("tersedia" in body && typeof body.tersedia !== "boolean") ||
      ("gambar" in body &&
        (typeof body.gambar !== "string" || !body.gambar.startsWith("/")))
    ) {
      return NextResponse.json(
        { pesan: "Data perubahan tidak valid." },
        { status: 400 },
      );
    }

    const bungaDiperbarui = {
      ...daftarBunga[index],
      ...body,
      harga: "harga" in body ? Number(body.harga) : daftarBunga[index].harga,
    };

    const daftarBaru = [...daftarBunga];
    daftarBaru[index] = bungaDiperbarui;

    setSemuaBunga(daftarBaru);

    return NextResponse.json({
      pesan: "Data bunga berhasil diperbarui.",
      data: bungaDiperbarui,
    });
  } catch {
    return NextResponse.json(
      { pesan: "Format data JSON tidak valid." },
      { status: 400 },
    );
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftarBunga = getSemuaBunga();

  const bungaAda = daftarBunga.some((item) => String(item.id) === String(id));

  if (!bungaAda) {
    return NextResponse.json(
      { pesan: "Bunga dengan ID tersebut tidak ditemukan." },
      { status: 404 },
    );
  }

  const daftarBaru = daftarBunga.filter(
    (item) => String(item.id) !== String(id),
  );

  setSemuaBunga(daftarBaru);

  return NextResponse.json({
    pesan: "Bunga berhasil dihapus.",
  });
}
