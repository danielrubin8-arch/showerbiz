// POST /api/photo
// מקבל תמונת JPEG אחת (הדף מקטין אותה לפני השליחה), שומר אותה ב-R2 בשם אקראי,
// ומחזיר מזהה. את הקישור /p/<id> הלקוח שולח לסתיו בוואטסאפ.
// דורש binding של R2 בשם PHOTOS (ראו docs/SETUP_cloudflare.md).
// התמונות נמחקות אוטומטית אחרי 30 יום, לפי חוק מחזור חיים שמוגדר על הדלי.

const MAX_BYTES = 4 * 1024 * 1024;

export async function onRequestPost({ request, env }) {
  if (!env.PHOTOS) return json({ error: "storage_not_configured" }, 503);

  // רק מהאתר עצמו
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: "forbidden" }, 403);
  }

  const type = (request.headers.get("Content-Type") || "").split(";")[0].trim();
  if (type !== "image/jpeg") return json({ error: "jpeg_only" }, 415);

  const declared = Number(request.headers.get("Content-Length") || 0);
  if (declared > MAX_BYTES) return json({ error: "too_large" }, 413);

  const body = await request.arrayBuffer();
  if (body.byteLength === 0) return json({ error: "empty" }, 400);
  if (body.byteLength > MAX_BYTES) return json({ error: "too_large" }, 413);

  // בדיקת חתימה: קובץ JPEG מתחיל ב-FF D8 FF
  const head = new Uint8Array(body, 0, 3);
  if (head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) {
    return json({ error: "not_jpeg" }, 415);
  }

  const id = randomId();
  await env.PHOTOS.put(`p/${id}.jpg`, body, {
    httpMetadata: { contentType: "image/jpeg" },
  });
  return json({ id }, 201);
}

export function onRequest() {
  return json({ error: "method_not_allowed" }, 405);
}

function randomId() {
  // 16 בתים אקראיים, base64url: 22 תווים, אי אפשר לנחש
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
