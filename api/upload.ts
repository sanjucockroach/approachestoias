import { put } from "@vercel/blob";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { filename, contentType, data } = body as {
      filename?: string;
      contentType?: string;
      data?: string;
    };

    if (!data) {
      return Response.json({ error: "Missing image data" }, { status: 400 });
    }

    const base64Data = data.includes(",") ? data.split(",")[1] : data;
    const buffer = Buffer.from(base64Data, "base64");
    const safeName = (filename || "image.png").replace(/[^a-zA-Z0-9._-]/g, "_");
    const pathname = `images/${Date.now()}-${safeName}`;

    const blob = await put(pathname, buffer, {
      access: "public",
      contentType: contentType || "image/png",
      addRandomSuffix: true,
    });

    return Response.json({ url: blob.url });
  } catch (error) {
    console.error("Blob upload error:", error);
    return Response.json({ error: "Failed to upload image" }, { status: 500 });
  }
}
