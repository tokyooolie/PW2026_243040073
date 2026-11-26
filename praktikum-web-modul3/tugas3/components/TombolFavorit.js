"use client";

import { useState } from "react";

export default function TombolFavorit({ judul }) {
  const [favorit, setFavorit] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFavorit(!favorit)}
      className={`rounded-xl px-5 py-3 text-sm font-bold transition ${
        favorit
          ? "bg-pink-100 text-rose-700"
          : "bg-rose-600 text-white hover:bg-rose-700"
      }`}
    >
      {favorit ? "♥ Ditambahkan ke Favorit" : "♡ Tambahkan ke Favorit"}
    </button>
  );
}
