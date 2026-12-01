import { PrismaClient } from "@prisma/client";
import { getUserIdServer } from "./getUserId";

const LIMIT = 30; // messages per window
const WINDOW_MS = 3 * 60 * 60 * 1000; // 3 hours

// In-memory fallback keeps the quota behaviour when no database is configured.
// It resets with the server process, which is honest for a local/demo deployment.
const memory = (globalThis.__adhavanQuota ??= new Map());
const dbEnabled = Boolean(process.env.DATABASE_URL);
const prisma = dbEnabled ? new PrismaClient() : null;

function checkMemory(userId, increment) {
  const now = new Date();
  let usage = memory.get(userId);

  if (!usage || now.getTime() - usage.windowStart.getTime() > WINDOW_MS) {
    usage = { windowStart: now, messageCount: 0 };
    memory.set(userId, usage);
  }

  const resetAt = new Date(usage.windowStart.getTime() + WINDOW_MS);
  if (usage.messageCount + increment > LIMIT) {
    return { allowed: false, remaining: 0, resetAt };
  }

  if (increment > 0) {
    usage.messageCount += increment;
    memory.set(userId, usage);
  }

  return {
    allowed: true,
    remaining: Math.max(0, LIMIT - usage.messageCount),
    resetAt,
  };
}

/** Returns { allowed, remaining, resetAt } and increments the counter. */
export async function checkAndCount(increment = 1) {
  const userId = await getUserIdServer();
  const now = new Date();

  if (!dbEnabled) return checkMemory(userId, increment);

  // Ensure a row exists
  let usage = await prisma.manuUsage.upsert({
    where: { userId },
    update: {},
    create: { userId, windowStart: now, messageCount: 0 },
  });

  /* ── reset window if expired ───────────────────────────── */
  const age = now.getTime() - usage.windowStart.getTime();
  if (age > WINDOW_MS) {
    usage = await prisma.manuUsage.update({
      where: { userId },
      data: { messageCount: 0, windowStart: now },
    });
  }

  /* ── still within current window ───────────────────────── */
  const wouldBe = usage.messageCount + increment;
  const resetAt = new Date(usage.windowStart.getTime() + WINDOW_MS);

  if (wouldBe > LIMIT) {
    return { allowed: false, remaining: 0, resetAt };
  }

  /* ── persist increment if > 0 ──────────────────────────── */
  if (increment > 0) {
    usage = await prisma.manuUsage.update({
      where: { userId },
      data: { messageCount: { increment } },
    });
  }

  return {
    allowed: true,
    remaining: LIMIT - usage.messageCount,
    resetAt,
  };
}

/* read-only helper – *no* counter bump */
export const getQuotaStatus = () => checkAndCount(0);
