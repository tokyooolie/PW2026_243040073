"use server";

import { prisma } from "../lib/prisma";
import { revalidatePath } from "next/cache";

// READ: Menampilkan semua tugas dan pencarian
export async function getTasks(search = "") {
  return await prisma.studentTask.findMany({
    where: search
      ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { course: { contains: search, mode: "insensitive" } },
          ],
        }
      : {},
    orderBy: {
      createdAt: "desc",
    },
  });
}

// CREATE: Menambahkan tugas
export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const deadline = String(formData.get("deadline") || "");

  if (!title || !course || !deadline) {
    throw new Error("Semua data wajib diisi.");
  }

  await prisma.studentTask.create({
    data: {
      title,
      course,
      deadline: new Date(deadline),
    },
  });

  revalidatePath("/");
}

// UPDATE: Mengubah tugas
export async function updateTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();
  const deadline = String(formData.get("deadline") || "");
  const isCompleted = formData.get("isCompleted") === "true";

  if (!Number.isInteger(id) || id <= 0 || !title || !course || !deadline) {
    throw new Error("Data perubahan tidak valid.");
  }

  await prisma.studentTask.update({
    where: { id },
    data: {
      title,
      course,
      deadline: new Date(deadline),
      isCompleted,
    },
  });

  revalidatePath("/");
}

// DELETE: Menghapus tugas
export async function deleteTask(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("ID tugas tidak valid.");
  }

  await prisma.studentTask.delete({
    where: { id },
  });

  revalidatePath("/");
}
