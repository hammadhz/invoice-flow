import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import InvoicePDF from "@/lib/pdf/InvoicePDF";
import { renderToStream } from "@react-pdf/renderer";
import React from "react";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const invoice = await prisma.invoice.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
    include: {
      client: true,
      items: true,
    },
  });

  if (!invoice) {
    return new Response("Not found", { status: 404 });
  }

  const stream = await renderToStream(
    React.createElement(InvoicePDF, { invoice })
  );

  return new Response(stream as any, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=${invoice.number}.pdf`,
    },
  });
}
