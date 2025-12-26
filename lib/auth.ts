import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { cache } from "react";

export const getCurrentUser = cache(async () => {
  const cookieStore = await cookies();

  const sessionId = cookieStore.get("session")?.value;
  if (!sessionId) return null;

  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
});
