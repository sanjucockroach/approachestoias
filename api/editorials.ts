import { list, put } from "@vercel/blob";

const BLOB_PATH = "data/editorials.json";

async function readEditorialsFromBlob() {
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
    const items = await readEditorialsFromBlob();
    return Response.json({ items });
  } catch (error) {
    console.error("GET /api/editorials error:", error);
    return Response.json({ error: "Failed to load editorials" }, { status: 500 });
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
      return Response.json({ error: "Missing editorial item" }, { status: 400 });
    }

    const existing = (await readEditorialsFromBlob()) ?? seedFallback ?? [];
    const newItem = {
      ...item,
      id: item.id || `editorial-${Date.now()}`,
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
    console.error("POST /api/editorials error:", error);
    return Response.json({ error: "Failed to save editorial" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (!id) {
      return Response.json({ error: "Missing id" }, { status: 400 });
    }

    const existing = (await readEditorialsFromBlob()) ?? [];
    const filtered = existing.filter((x: { id: string }) => x.id !== id);

    await put(BLOB_PATH, JSON.stringify(filtered), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });

    return Response.json({ items: filtered });
  } catch (error) {
    console.error("DELETE /api/editorials error:", error);
    return Response.json({ error: "Failed to delete editorial" }, { status: 500 });
  }
}
