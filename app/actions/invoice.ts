"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createInvoice(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const clientId = formData.get("clientId") as string;
  const items = JSON.parse(formData.get("items") as string);

  const total = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  await prisma.invoice.create({
    data: {
      number: `INV-${Date.now()}`,
      clientId,
      userId: user.id,
      total,
      items: {
        create: items.map((item: any) => ({
          title: item.title,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
  });

  revalidatePath("/dashboard/invoices");
}
