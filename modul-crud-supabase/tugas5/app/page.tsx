"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./actions";

type Task = {
  id: number;
  title: string;
  course: string;
  deadline: Date;
  isCompleted: boolean;
  createdAt: Date;
};

function formatDate(date: Date | string) {
  return new Date(date).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function toDateInput(date: Date | string) {
  const value = new Date(date);
  const local = new Date(value.getTime() - value.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadTasks(keyword = "") {
    try {
      const data = await getTasks(keyword);
      setTasks(data as Task[]);
    } catch {
      setMessage("Gagal mengambil data tugas.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTasks();
  }, []);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const formData = new FormData(event.currentTarget);
      await createTask(formData);
      event.currentTarget.reset();
      await loadTasks(search);
      setMessage("Tugas berhasil ditambahkan!");
    } catch {
      setMessage("Gagal menambahkan tugas.");
    }
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const formData = new FormData(event.currentTarget);
      await updateTask(formData);
      setEditing(null);
      await loadTasks(search);
      setMessage("Tugas berhasil diperbarui!");
    } catch {
      setMessage("Gagal memperbarui tugas.");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Yakin ingin menghapus tugas ini?")) return;

    try {
      const formData = new FormData();
      formData.append("id", String(id));
      await deleteTask(formData);
      await loadTasks(search);
      setMessage("Tugas berhasil dihapus!");
    } catch {
      setMessage("Gagal menghapus tugas.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10 text-slate-800">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 rounded-2xl bg-slate-900 p-8 text-white shadow-lg">
          <p className="mb-2 text-sm font-medium text-blue-300">
            STUDENT PRODUCTIVITY
          </p>
          <h1 className="text-3xl font-bold">StudentTask</h1>
          <p className="mt-2 text-slate-300">
            Kelola dan pantau semua tugas kuliahmu dengan mudah.
          </p>
        </header>

        {message && (
          <div className="mb-5 rounded-lg bg-blue-100 p-3 text-sm text-blue-800">
            {message}
          </div>
        )}

        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold">Tambah Tugas Baru</h2>

          <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Nama Tugas
              </label>
              <input
                name="title"
                type="text"
                placeholder="Contoh: Laporan Praktikum"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Mata Kuliah
              </label>
              <input
                name="course"
                type="text"
                placeholder="Contoh: Pemrograman Web"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Deadline</label>
              <input
                name="deadline"
                type="datetime-local"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-700 p-3 font-semibold text-white hover:bg-blue-800"
              >
                + Tambahkan Tugas
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">Daftar Tugas</h2>
              <p className="text-sm text-slate-500">
                Total {tasks.length} tugas ditemukan
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => {
                const keyword = event.target.value;
                setSearch(keyword);
                void loadTasks(keyword);
              }}
              placeholder="Cari nama tugas atau mata kuliah..."
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500 sm:max-w-sm"
            />
          </div>

          {loading ? (
            <p className="py-8 text-center text-slate-500">Memuat data...</p>
          ) : tasks.length === 0 ? (
            <p className="py-10 text-center text-slate-500">
              Belum ada tugas. Silakan tambahkan tugas baru!
            </p>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <article
                  key={task.id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  {editing?.id === task.id ? (
                    <form onSubmit={handleUpdate} className="space-y-3">
                      <input type="hidden" name="id" value={task.id} />

                      <input
                        name="title"
                        defaultValue={task.title}
                        required
                        className="w-full rounded-lg border p-3"
                      />

                      <input
                        name="course"
                        defaultValue={task.course}
                        required
                        className="w-full rounded-lg border p-3"
                      />

                      <input
                        name="deadline"
                        type="datetime-local"
                        defaultValue={toDateInput(task.deadline)}
                        required
                        className="w-full rounded-lg border p-3"
                      />

                      <label className="flex items-center gap-2 text-sm">
                        <input
                          name="isCompleted"
                          type="checkbox"
                          value="true"
                          defaultChecked={task.isCompleted}
                        />
                        Tugas sudah selesai
                      </label>

                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="rounded-lg bg-blue-700 px-4 py-2 text-white"
                        >
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(null)}
                          className="rounded-lg bg-slate-200 px-4 py-2"
                        >
                          Batal
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex flex-col justify-between gap-3 sm:flex-row">
                        <div>
                          <h3 className="text-lg font-bold">{task.title}</h3>
                          <p className="text-sm text-slate-500">
                            {task.course}
                          </p>
                          <p className="mt-2 text-sm text-slate-600">
                            Deadline: {formatDate(task.deadline)}
                          </p>
                        </div>

                        <span
                          className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${
                            task.isCompleted
                              ? "bg-green-100 text-green-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {task.isCompleted ? "Selesai" : "Belum Selesai"}
                        </span>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => setEditing(task)}
                          className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(task.id)}
                          className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                        >
                          Hapus
                        </button>
                      </div>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-8 text-center text-sm text-slate-500">
          StudentTask – Aplikasi Manajemen Tugas Mahasiswa
        </footer>
      </div>
    </main>
  );
}
