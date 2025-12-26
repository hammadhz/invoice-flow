import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import InvoiceForm from "./InvoiceForm";
import Link from "next/link";

export default async function InvoicesPage() {
  const user = await getCurrentUser();

  const invoices = await prisma.invoice.findMany({
    where: { userId: user!.id },
    include: { client: true },
    orderBy: { createdAt: "desc" },
  });

  const clients = await prisma.client.findMany({
    where: { userId: user!.id },
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Invoices</h1>

      <InvoiceForm clients={clients} />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {invoices.map((inv) => (
          <Link
            href={`/dashboard/invoices/${inv.id}`}
            key={inv.id}
            className="p-4 bg-white shadow-lg rounded-xl hover:shadow-2xl transition flex flex-col gap-2 cursor-pointer"
          >
            <p className="font-semibold text-gray-800">{inv.number}</p>
            <p className="text-sm text-gray-500">
              {inv.client.name} — ${inv.total.toFixed(2)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
