# העלאת האתר ל-miklachon-tlv.com: מה סתיו עושה (פעם אחת)

> **הגרסה המעודכנת והמפורטת:** `docs/CLAUDE_CODE_go-live.md` (נבדקה על ידי צוות אדום). הקובץ הזה הוא תקציר.

> הכול בחינם. בערך 30 עד 45 דקות. אפשר להדביק את הקובץ הזה לקלוד ולבקש שילווה צעד אחרי צעד.
> בכל חשבון שנפתח: להפעיל אימות דו-שלבי.

## 1. חשבון Cloudflare
1. נרשמים ב-dash.cloudflare.com עם המייל של העסק.
2. Profile → Authentication → מפעילים אימות דו-שלבי.

## 2. הדומיין עובר לניהול של Cloudflare
1. ב-Cloudflare: **Add a domain** → `miklachon-tlv.com` → בוחרים את התוכנית **Free**.
2. בסוף התהליך Cloudflare מציג **שני שרתי שמות** (Nameservers), משהו כמו `xxx.ns.cloudflare.com`.
3. ב-Hostinger: **Domains** → `miklachon-tlv.com` → **DNS / Nameservers** → **Change nameservers** → מדביקים את שני השרתים של Cloudflare ושומרים.
4. מחכים למייל מ-Cloudflare שהדומיין פעיל. לרוב זה כמה דקות, לפעמים עד יום.
5. ב-Hostinger לא קונים שום תוספת (אחסון, מייל, SSL). Cloudflare נותן הכול.

## 3. אחסון התמונות (R2)
1. בתפריט: **R2 Object Storage**. ייתכן שיבקש להוסיף אמצעי תשלום כדי להפעיל. עד 10GB זה בחינם, ותמונות של לקוחות לא יתקרבו לזה.
2. **Create bucket** → שם: `miklachon-photos` → Create.
3. בתוך הדלי: **Settings** → **Object lifecycle rules** → **Add rule**:
   - Prefix: `p/`
   - Delete objects after **30 days**
4. **לא** מפעילים Public access. התמונות מוצגות רק דרך האתר.

## 4. האתר (Cloudflare Pages)
1. **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → מאשרים את GitHub → בוחרים את `showerbiz`.
2. הגדרות הבנייה:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: `sh scripts/build.sh`
   - Build output directory: `dist`
3. **Save and Deploy**.
4. בפרויקט שנוצר: **Settings** → **Bindings** → **Add** → **R2 bucket**:
   - Variable name: `PHOTOS` (באותיות גדולות, בדיוק כך)
   - R2 bucket: `miklachon-photos`
5. **Deployments** → בפריסה האחרונה: **Retry deployment**, כדי שהחיבור לתמונות ייכנס לתוקף.
6. **Custom domains** → **Set up a custom domain** → `miklachon-tlv.com`. אחר כך עוד אחד: `www.miklachon-tlv.com`.

## 5. מדידה
1. **Web Analytics** (בפרויקט של Pages, תחת Metrics): מפעילים. זה מראה כמה נכנסים לאתר, בלי עוגיות.
2. **Google Search Console** (search.google.com/search-console): **Add property** → **Domain** → `miklachon-tlv.com`. גוגל ייתן רשומת TXT. מוסיפים אותה ב-Cloudflare תחת **DNS** → **Records** → **Add record**, סוג TXT. אחרי האימות: **Sitemaps** → `https://miklachon-tlv.com/sitemap.xml` → Submit.

## 6. הגנה מספאם על העלאת התמונות (מומלץ)
**Security** → **WAF** → **Rate limiting rules** → **Create rule**:
- If URI Path equals `/api/photo`
- יותר מ-5 בקשות ב-10 שניות מאותה כתובת IP → **Block**

## 7. בדיקה מהטלפון
1. נכנסים ל-https://miklachon-tlv.com.
2. לוחצים "צלמו את המקלחון", מצלמים, ולוחצים "שליחה בוואטסאפ".
3. נפתח צ'אט עם 054-392-2502 עם הודעה וקישור. שולחים, ופותחים את הקישור. התמונה אמורה להופיע.
4. מעדכנים את דניאל, והוא סוגר את העותק הזמני של האתר בגיטהאב שלו.
