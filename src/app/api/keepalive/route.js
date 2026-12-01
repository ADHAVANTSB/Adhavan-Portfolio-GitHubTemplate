// Optional keepalive for a hosted PostgreSQL/Supabase database.
// Supabase's free plan pauses inactive projects after 7 days.
// Without DATABASE_URL this reports the configuration state honestly.

import { PrismaClient } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return Response.json({
      configured: false,
      message: "No database configured; keepalive is not needed.",
    });
  }

  const prisma = new PrismaClient();
  try {
    await prisma.comment.findFirst();
    return Response.json({ configured: true, message: "Keep-alive success" });
  } catch (error) {
    console.error("Keepalive route error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
