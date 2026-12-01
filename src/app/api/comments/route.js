// Comments API: Prisma + Supabase when configured, in-memory fallback otherwise.
// The fallback keeps the discussion UI usable without exposing write access to
// a database that has not been configured yet.

import { PrismaClient } from "@prisma/client";

const dbEnabled = Boolean(process.env.DATABASE_URL);
const prisma = dbEnabled ? new PrismaClient() : null;

const globalStore = (globalThis.__adhavanComments ??= {
  nextId: 2,
  comments: [
    {
      id: 1,
      name: "Adhavan T S B",
      avatar: null,
      content:
        "Welcome to the discussion. Ask about a project, the stack, or a note on this site. Be specific and kind, and include enough context to reproduce a problem.",
      parentId: null,
      createdAt: "2026-01-01T00:00:00.000Z",
      reactions: {},
      isAuthor: true,
      isTopComment: true,
    },
  ],
});
const recentPosts = (globalThis.__adhavanCommentRate ??= new Map());

const MAX_NAME = 60;
const MAX_CONTENT = 8000;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function validComment({ name, content }) {
  return (
    typeof name === "string" &&
    name.trim().length >= 2 &&
    name.trim().length <= MAX_NAME &&
    typeof content === "string" &&
    content.trim().length >= 2 &&
    content.trim().length <= MAX_CONTENT
  );
}

function authorFields(request) {
  const token = process.env.ADMIN_TOKEN;
  const supplied = request.headers.get("x-admin-token");
  return token && supplied === token
    ? { isAuthor: true, isTopComment: false }
    : { isAuthor: false, isTopComment: false };
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!validComment(body)) {
      return json({ error: "Add a name and a comment within the allowed length." }, 400);
    }

    const fields = authorFields(request);
    const data = {
      name: body.name.trim(),
      avatar: typeof body.avatar === "string" ? body.avatar : null,
      content: body.content.trim(),
      parentId: Number.isInteger(body.parentId) ? body.parentId : null,
      reactions: {},
      ...fields,
    };

    if (!dbEnabled) {
      const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
      const now = Date.now();
      const windowStart = recentPosts.get(ip) || 0;
      if (now - windowStart < 10_000) {
        return json({ error: "Please wait a moment before posting again." }, 429);
      }
      recentPosts.set(ip, now);

      if (data.parentId && !globalStore.comments.some((c) => c.id === data.parentId)) {
        return json({ error: "The comment you replied to no longer exists." }, 400);
      }

      const comment = {
        ...data,
        id: globalStore.nextId++,
        createdAt: new Date().toISOString(),
      };
      globalStore.comments.push(comment);
      return json(comment, 201);
    }

    const comment = await prisma.comment.create({ data });
    return json(comment, 201);
  } catch (error) {
    console.error("Error creating comment:", error);
    return json({ error: "The comment could not be saved." }, 500);
  }
}

export async function GET() {
  try {
    if (!dbEnabled) {
      return json(
        [...globalStore.comments].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
      );
    }

    const comments = await prisma.comment.findMany({
      orderBy: { createdAt: "desc" },
    });
    return json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return json({ error: "Comments could not be loaded." }, 500);
  }
}

export async function PATCH(request) {
  try {
    const { id, reactions } = await request.json();
    if (!Number.isInteger(id) || !reactions || typeof reactions !== "object") {
      return json({ error: "A comment id and reactions are required." }, 400);
    }

    if (!dbEnabled) {
      const comment = globalStore.comments.find((item) => item.id === id);
      if (!comment) return json({ error: "Comment not found." }, 404);
      comment.reactions = reactions;
      return json(comment);
    }

    const updated = await prisma.comment.update({
      where: { id },
      data: { reactions },
    });
    return json(updated);
  } catch (error) {
    console.error("Error updating comment:", error);
    return json({ error: "The reaction could not be saved." }, 500);
  }
}
