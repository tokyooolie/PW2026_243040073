"use client";

export default function ErrorInspirasi({ error, reset }) {
  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-6">
      <div className="max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-red-700">
          Gagal Memuat Data Bunga
        </h2>

        <p className="mt-3 text-sm text-gray-600">{error.message}</p>

        <button
          onClick={() => reset()}
          className="mt-5 rounded-lg bg-pink-700 px-5 py-2 font-semibold text-white hover:bg-pink-800"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  );
}
