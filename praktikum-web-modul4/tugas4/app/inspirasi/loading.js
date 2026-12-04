export default function LoadingInspirasi() {
  return (
    <div className="min-h-screen bg-pink-50 p-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-xl font-bold text-pink-800 animate-pulse">
          Sedang mengambil data bunga...
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-32 rounded-xl bg-pink-200 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
