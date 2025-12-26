"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createClient(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  await prisma.client.create({
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      phone: formData.get("phone") as string,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard/clients");
}

export async function deleteClient(id: string) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  await prisma.client.deleteMany({
    where: { id, userId: user.id },
  });

  revalidatePath("/dashboard/clients");
}
