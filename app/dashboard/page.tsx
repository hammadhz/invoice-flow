import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  const [clientsCount, invoicesCount] = await Promise.all([
    prisma.client.count({ where: { userId: user!.id } }),
    prisma.invoice.count({ where: { userId: user!.id } }),
  ]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Welcome back{user?.name ? `, ${user.name}` : ""}
      </h1>
      <p className="text-gray-500 mb-6">Here’s an overview of your account</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard
          title="Clients"
          value={clientsCount}
          href="/dashboard/clients"
          gradient="from-indigo-400 to-indigo-600"
        />
        <DashboardCard
          title="Invoices"
          value={invoicesCount}
          href="/dashboard/invoices"
          gradient="from-green-400 to-green-600"
        />
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  value,
  href,
  gradient,
}: {
  title: string;
  value: number;
  href: string;
  gradient: string;
}) {
  return (
    <Link
      href={href}
      className={`p-6 rounded-xl shadow-lg text-white bg-gradient-to-r ${gradient} hover:scale-105 transform transition`}
    >
      <p className="text-sm">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </Link>
  );
}
