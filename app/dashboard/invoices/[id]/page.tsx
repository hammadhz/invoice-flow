import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function InvoiceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await getCurrentUser();

  const invoice = await prisma.invoice.findFirst({
    where: { id: params.id, userId: user!.id },
    include: { client: true, items: true },
  });

  if (!invoice)
    return <div className="p-6 text-gray-500">Invoice not found</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">{invoice.number}</h1>

      <div className="bg-white text-gray-400 shadow-lg p-4 rounded-xl space-y-2">
        <p>
          <strong>Client:</strong> {invoice.client.name}
        </p>
        <p>
          <strong>Email:</strong> {invoice.client.email}
        </p>
        <p>
          <strong>Company:</strong> {invoice.client.company || "-"}
        </p>
        <p>
          <strong>Phone:</strong> {invoice.client.phone || "-"}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-gray-400 border-collapse bg-white shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">Item</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Price</th>
              <th className="p-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id} className="border-b last:border-b-0">
                <td className=" p-3">{item.title}</td>
                <td className="p-3 text-center">{item.quantity}</td>
                <td className="p-3 text-center">${item.price}</td>
                <td className="p-3 text-center">
                  ${item.price * item.quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-right font-bold text-gray-900 text-lg">
        Total: ${invoice.total.toFixed(2)}
      </div>

      <a
        href={`/dashboard/invoices/${invoice.id}/pdf`}
        className="inline-block mt-4 bg-indigo-600 text-white px-6 py-2 rounded-full shadow hover:bg-indigo-700 transition"
      >
        Download PDF
      </a>
    </div>
  );
}
