# showerbiz

דף נחיתה לעסק לניקוי מקלחונים וחדרי רחצה בתל אביב והמרכז. עברית בלבד, מימין לשמאל, סטטי (HTML + CSS, בלי בנייה).

## מה יש כאן

| נתיב | מה זה |
|---|---|
| `index.html` | **דף הנחיתה** (גרסה 1 שנבנתה מחדש): עולם אחד, חדר הרחצה, חמש תחנות בגלילה וכפתור צילום ששולח תמונה לוואטסאפ |
| `plan.html` | התוכנית: מבנה הדף, חמש הגרסאות בתוך טלפון, ושאלות פתוחות |
| `scrollcraft/` | הבריף של הבנייה מחדש (`builds/miklachon/BRIEF.md`) ורישום טביעות האצבע |
| `versions/` | חמש גרסאות העיצוב הראשונות (ארכיון). גרסה 1 נבחרה ב-24.11 |
| `design-system/` | `tokens.css` (צבעים, פונטים, מרווחים), `components.css` (רכיבים), `site.js` (אייקונים, וואטסאפ, סליידר), `index.html` (תצוגה) |
| `assets/img/` | תמונת הרקע (2K ו-900, webp ו-jpg), הלוגו (מקור, שקוף, מגן בלבד), favicon |
| `references/` | הרפרנסים שהעיצוב מבוסס עליהם (לא בשימוש בדף) |

## איך רואים

פותחים את `index.html` בדפדפן. או משרת מקומי מתיקיית הריפו:

```
python -m http.server 5173
```

ואז http://localhost:5173

## לפני שעולים לאוויר

- טלפון, וואטסאפ ושם העסק מוגדרים במקום אחד: `BUSINESS` בראש `design-system/site.js`.
- כל מה שמסומן בצהוב (`class="ph"`) הוא דוגמה: מחירים, דירוג, ביקורות, שעות. מחליפים באמיתי או מוחקים.
- את סרגל הטיוטה הצהוב (`draft-banner`) מוחקים.
- שכבת האבנית על הזכוכית (`assets/img/hero-limescale.webp`) מצוירת. אם יהיו תמונות לפני/אחרי אמיתיות, אפשר להחליף.
- התמונה של סתיו בתחנה "מי מגיע": `assets/img/stav-face.*` (חיתוך ריבועי מהסלפי ששלח).

## העלאה לאוויר

- `sh scripts/build.sh` בונה את `dist/` עם קבצי האתר בלבד (בלי `plan.html`, `versions/`, `references/`, `scrollcraft/`).
- Cloudflare Pages: Build command `sh scripts/build.sh`, Build output directory `dist`.
- `_headers`: כותרות אבטחה (Cloudflare Pages קורא אותו). `robots.txt` ו-`sitemap.xml` בשורש.
- הדומיין `miklachon-tlv.com` כתוב ב-`index.html` (canonical, og, JSON-LD), ב-`robots.txt` וב-`sitemap.xml`. אם הוא משתנה, מחליפים בכל המקומות.
- `docs/PROMPT_google-business-profile.md`: פרומפט שסתיו מדביק לקלוד כדי להקים את פרופיל העסק בגוגל.
- `functions/`: שתי פונקציות של Cloudflare Pages. `api/photo.js` מקבל את התמונה מכפתור הצילום ושומר אותה ב-R2 (binding בשם `PHOTOS`). `p/[id].js` מציג אותה בקישור שנשלח לסתיו בוואטסאפ. התמונות נמחקות אחרי 30 יום. העלאת התמונה פעילה רק בכתובות שב-`BUSINESS.photoHosts` (`design-system/site.js`). בכל כתובת אחרת הכפתור פותח וואטסאפ רגיל.
- `docs/SETUP_cloudflare.md`: מה סתיו עושה פעם אחת כדי להעלות את האתר לדומיין: Cloudflare, ‏Hostinger, ‏R2, ‏Search Console.
