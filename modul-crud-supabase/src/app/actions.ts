"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ: Mengambil seluruh catatan
export async function getNotes() {
  return await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE: Menyimpan catatan baru
export async function createNote(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!title || !content) return;

  await prisma.note.create({
    data: { title, content },
  });

  revalidatePath("/");
}

// 3. UPDATE: Memperbarui catatan
export async function updateNote(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!id || !title || !content) return;

  await prisma.note.update({
    where: { id },
    data: { title, content },
  });

  revalidatePath("/");
}

// 4. DELETE: Menghapus catatan
export async function deleteNote(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.note.delete({
    where: { id },
  });

  revalidatePath("/");
}
