// GET /p/<id>      דף קטן שמציג את התמונה (וואטסאפ מציג ממנו תצוגה מקדימה של התמונה)
// GET /p/<id>.jpg  התמונה עצמה
// אף אחד מהם לא נכנס לגוגל (noindex), והכתובות אקראיות.

const ID = /^[A-Za-z0-9_-]{22}$/;

export async function onRequestGet({ params, request, env }) {
  const raw = String(params.id || "");
  const isJpg = raw.endsWith(".jpg");
  const id = isJpg ? raw.slice(0, -4) : raw;
  if (!ID.test(id) || !env.PHOTOS) return notFound();

  if (isJpg) {
    const obj = await env.PHOTOS.get(`p/${id}.jpg`);
    if (!obj) return notFound();
    return new Response(obj.body, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "private, max-age=86400",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const exists = await env.PHOTOS.head(`p/${id}.jpg`);
  if (!exists) return notFound();
  const img = new URL(`/p/${id}.jpg`, request.url).href;
  const html = `<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>תמונה של מקלחון · מקלחון תל אביב</title>
<meta property="og:title" content="תמונה של מקלחון להערכת מחיר">
<meta property="og:image" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<style>body{margin:0;background:#0f2742;display:grid;place-items:center;min-height:100vh}img{max-width:100%;max-height:100vh}</style>
</head>
<body><img src="${img}" alt="תמונה של מקלחון שנשלחה להערכת מחיר"></body>
</html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, max-age=3600",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function notFound() {
  return new Response("התמונה לא נמצאה, או שעברו 30 יום והיא נמחקה.", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
