import { list, put } from "@vercel/blob";

const BLOB_PATH = "data/blogs.json";

async function readBlogsFromBlob() {
  const { blobs } = await list({ prefix: BLOB_PATH, limit: 1 });
  if (!blobs || blobs.length === 0) {
    return null;
  }
  const res = await fetch(`${blobs[0].url}?t=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) return null;
  return await res.json();
}

export async function GET() {
  try {
    const items = await readBlogsFromBlob();
    return Response.json({ items });
  } catch (error) {
    console.error("GET /api/blogs error:", error);
    return Response.json({ error: "Failed to load blogs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { item, seedFallback } = body as {
      item: { id?: string; [key: string]: unknown };
      seedFallback?: Array<{ id: string; [key: string]: unknown }>;
    };

    if (!item) {
      return Response.json({ error: "Missing blog item" }, { status: 400 });
    }

    const existing = (await readBlogsFromBlob()) ?? seedFallback ?? [];
    const newItem = {
      ...item,
      id: item.id || `blog-${Date.now()}`,
    };

    const idx = existing.findIndex((x: { id: string }) => x.id === newItem.id);
    if (idx >= 0) {
      existing[idx] = newItem;
    } else {
      existing.unshift(newItem);
    }

    await put(BLOB_PATH, JSON.stringify(existing), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });

    return Response.json({ items: existing });
  } catch (error) {
    console.error("POST /api/blogs error:", error);
    return Response.json({ error: "Failed to save blog" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return Response.json({ error: "Missing id" }, { status: 400 });
    }

    const existing = (await readBlogsFromBlob()) ?? [];
    const filtered = existing.filter((x: { id: string }) => x.id !== id);

    await put(BLOB_PATH, JSON.stringify(filtered), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });

    return Response.json({ items: filtered });
  } catch (error) {
    console.error("DELETE /api/blogs error:", error);
    return Response.json({ error: "Failed to delete blog" }, { status: 500 });
  }
}
