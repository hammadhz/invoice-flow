import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import ClientForm from "./ClientForm";

export default async function ClientsPage() {
  const user = await getCurrentUser();

  const clients = await prisma.client.findMany({
    where: { userId: user!.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Clients</h1>

      <ClientForm />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map((client) => (
          <div
            key={client.id}
            className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition"
          >
            <p className="font-semibold text-gray-800 text-lg">{client.name}</p>
            <p className="text-sm text-gray-500">{client.email}</p>
            {client.company && (
              <p className="text-sm text-gray-500">{client.company}</p>
            )}
            {client.phone && (
              <p className="text-sm text-gray-500">{client.phone}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
