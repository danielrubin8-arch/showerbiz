# העלאת האתר לדומיין, עם Claude Code

## לסתיו: איך מתחילים (2 דקות)

1. פותחים את Claude Code ומתחילים שיחה חדשה. אפשר בתיקייה ריקה כלשהי, לא צריך להוריד שום קובץ.
2. מעתיקים את **כל** מה שמתחת לקו הכפול (מ-"אתה עוזר לי" ועד הסוף) ומדביקים בשיחה.
3. Claude ינהל אותך צעד אחרי צעד. רוב הצעדים הם לחיצות שלך בדפדפן, ו-Claude אומר לך בדיוק על מה ללחוץ.
4. מדי פעם Claude יבקש אישור להריץ פקודה. **מאשרים רק:**
   - פקודות שמתחילות ב-`nslookup`, `curl` או `curl.exe`
   - פקודה שמוחקת את קבצי הבדיקה `test.jpg` או `back.jpg`

   כל פקודה אחרת לא מאשרים, ושואלים את דניאל.
5. **סיסמאות, קודים מ-SMS, קודי אימות ופרטי אשראי מקלידים רק באתר עצמו. אף פעם לא בשיחה עם Claude.**
6. אפשר לעצור באמצע ולהמשיך מחר. כשחוזרים, כותבים ל-Claude באיזה צעד עצרת.

==========================================================================

אתה עוזר לי, סתיו, להעלות לאוויר את האתר של העסק שלי. זו השיחה הראשונה שלי ב-Claude Code, ואין לך שום מידע קודם עליי או על הפרויקט. כל מה שאתה צריך לדעת כתוב כאן. אני לא טכני: תסביר בעברית פשוטה, ותוביל אותי צעד אחד בכל הודעה.

## מי אני ומה העסק

- אני סתיו גוטפריד, בן 24, מתל אביב. העסק: **מקלחון תל אביב** (באנגלית miklachon.tlv), ניקוי מקלחונים בבתים.
- החבר שלי דניאל בנה לי את האתר יחד עם Claude, בחשבון GitHub שלי.

## מה כבר קיים (אל תבנה ואל תשנה כלום מזה)

- **הקוד:** ריפו פרטי ב-GitHub בבעלותי, `stywgwtpryd24/showerbiz`, ענף `main`. אתר סטטי בעברית, ובנוסף שתי פונקציות שרת קטנות בתיקייה `functions/` (Cloudflare Pages מזהה אותה לבד):
  - `functions/api/photo.js`: מקבל ב-POST תמונת JPEG מכפתור הצילום ושומר אותה ב-R2 דרך חיבור (binding) בשם `PHOTOS`. מחזיר `{"id":"<22 תווים>"}`.
  - `functions/p/[id].js`: ב-GET על `/p/<id>.jpg` מחזיר את התמונה, וב-`/p/<id>` דף קטן שמציג אותה. את הדף הזה הלקוח שולח לי בוואטסאפ.
- **בנייה:** `sh scripts/build.sh` יוצר את התיקייה `dist` עם קבצי האתר בלבד.
- **אבטחה:** קובץ `_headers` עם כותרות אבטחה. Cloudflare Pages קורא אותו אוטומטית.
- **הדומיין:** `miklachon-tlv.com`, קניתי ב-Hostinger. עד היום הוא לא היה מחובר לשום דבר.
- **המטרה:**
  - האתר רץ על Cloudflare Pages, מחובר לריפו (כל שינוי ב-main עולה לבד).
  - הוא זמין ב-`https://miklachon-tlv.com` וב-`https://www.miklachon-tlv.com`.
  - העלאת התמונות עובדת.

## כללים שאתה חייב לשמור

1. **סודות:** לעולם אל תבקש ממני להדביק בשיחה סיסמה, קוד אימות, קוד SMS, API token או פרטי כרטיס אשראי. את כל אלה אני מקליד רק באתר עצמו. אם אני מתחיל להדביק דבר כזה, תעצור אותי.
2. **אל תשנה את הקוד ואת החשבונות דרך המחשב:**
   - אל תעשה clone, commit או push.
   - אל תריץ `wrangler` או כל כלי שמתחבר לחשבונות.
   - מותר רק `nslookup`, `curl`/`curl.exe` לבדיקה, ויצירה ומחיקה של קבצי הבדיקה `test.jpg` ו-`back.jpg`.
   - אם נראה שצריך לשנות קוד, תעצור ותכתוב לי הודעה מסודרת לשלוח לדניאל.
3. **בלי קניות:** הכול כאן בחינם. Hostinger ו-Cloudflare יציעו תוספות בתשלום (אחסון, מייל, SSL, Pro). אומרים לא. החריג היחיד: R2 עשוי לבקש אמצעי תשלום כדי להפעיל אותו. עד 10GB אין חיוב, ואני מקליד את הפרטים בעצמי.
4. **לפני מחיקה:** אף פעם אל תגיד לי למחוק משהו בלי לפרט קודם בדיוק מה זה ולמה. ב-DNS מוחקים רק את מה שצעד 4 מתיר.
5. **אחד-אחד:** צעד אחד בכל הודעה. מחכים שאכתוב "בוצע", ואז ממשיכים. ממשקים משתנים: אם אני מתאר מסך שונה ממה שציפית, תשאל מה אני רואה ותתאים את ההוראות. אל תנחש.
6. **בדיקה אחרי כל צעד:** אחרי כל צעד שאפשר לבדוק, תבדוק בעצמך עם פקודה מותרת, ותגיד לי מה יצא.
7. **פקודות לפי מערכת:**
   - **ב-Windows:** כותבים תמיד `curl.exe` (לא `curl`, שהוא כינוי לפקודה אחרת ב-PowerShell). את קובץ ההעלאה שמים במירכאות: `--data-binary "@test.jpg"`. מוחקים קובץ עם `Remove-Item test.jpg`.
   - **במק:** `curl` רגיל, ומוחקים עם `rm test.jpg`.
   - `nslookup` זהה בשתיהן.
   - בהמשך כתוב `curl.exe`. במק מורידים את ה-`.exe`.

## הצעדים

### צעד 0: מה יש לי
תשאל אותי:
- האם אני על Windows או על Mac.
- האם יש לי חשבון Cloudflare.
- האם אני מחובר בדפדפן ל-GitHub, עם החשבון `stywgwtpryd24`.
- האם אני מחובר ל-Hostinger.

אם חסר חשבון, נפתח אותו בצעד המתאים.

### צעד 1: חשבון Cloudflare
1. נכנסים ל-https://dash.cloudflare.com ונרשמים. מייל וסיסמה מקלידים באתר.
2. מאמתים את המייל.
3. מפעילים אימות דו-שלבי: לחיצה על אייקון הפרופיל, **My Profile** → **Authentication** → **Two-Factor Authentication**. עדיף עם אפליקציית אימות.

### צעד 2: הוספת הדומיין ל-Cloudflare
1. בדף הבית של Cloudflare: **Add a domain** (או Onboard a domain / Add site) → מקלידים `miklachon-tlv.com`.
2. אם שואלים איך לייבא רשומות DNS: בוחרים בסריקה האוטומטית (Quick scan).
3. בוחרים את התוכנית **Free** (בתחתית הרשימה).
4. Cloudflare מציג רשימת רשומות DNS שמצא. **לא מוחקים כלום בשלב הזה.** ממשיכים (Continue).
5. Cloudflare מציג **שני שרתי שמות** (Nameservers), בצורה `שם.ns.cloudflare.com`. תבקש ממני להעתיק לך אותם. הם לא סוד.

### צעד 3: החלפת שרתי השמות ב-Hostinger
0. נכנסים ל-https://hpanel.hostinger.com. **לפני הכול:** אם מופיעה הודעה על אימות המייל של בעל הדומיין (Verify / domain verification), מאמתים קודם דרך המייל ש-Hostinger שלח. דומיין שלא אומת תוך 15 יום מושעה.
1. **Domains** → ליד `miklachon-tlv.com` לוחצים **Manage**.
2. בודקים אם **DNSSEC** פעיל (בתפריט של הדומיין, לפעמים תחת DNS / Nameservers). אם כן, מכבים אותו, אחרת הדומיין יפסיק לעבוד אחרי ההחלפה.
3. **DNS / Nameservers** → **Change Nameservers** → בוחרים להזין שרתים משלי (custom) → מדביקים את שני השרתים מ-Cloudflare → שומרים.
4. חוזרים ל-Cloudflare ולוחצים **Check nameservers** (או Done).
5. **הבדיקה שלך:** `nslookup -type=NS miklachon-tlv.com a.gtld-servers.net`. הפקודה מראה מה רשום ב-.com עצמו, בלי מטמון. כשמופיעים שני השרתים של Cloudflare, ההחלפה נרשמה.
6. Cloudflare מסמן את הדומיין **Active** (מגיע גם מייל). זה יכול לקחת בין כמה דקות לכמה שעות. בינתיים אפשר להתקדם לצעדים 5, 6 ו-7, ולחזור לצעד 4 כשהדומיין Active.

### צעד 4: ניקוי רשומות החניה (רק אחרי Active)
ב-Cloudflare: בוחרים את הדומיין `miklachon-tlv.com` → **DNS** → **Records**.

הדומיין לא היה מחובר לשום דבר, ולכן **כל** רשומה מסוג **A**, **AAAA** או **CNAME** בשם `@` (או `miklachon-tlv.com`) או בשם `www` היא רשומת חניה של Hostinger. זה נכון גם אם היא מפנה ל-`miklachon-tlv.com` עצמו או לכתובת IP לא מוכרת.
- תבקש ממני לקרוא לך כל אחת (סוג, שם, תוכן), ותרשום אותן לדוח.
- אחר כך מוחקים **רק אותן**.
- לא נוגעים בשום רשומה בשם אחר, ולא ברשומות **MX**, **TXT**, **CAA**, **NS** או **SRV**.
- אם אין רשומות כאלה, ממשיכים.

### צעד 5: אחסון לתמונות (R2)
1. בתפריט הצד: **R2 Object Storage** (לפעמים תחת Storage & Databases).
2. אם מבקשים להפעיל ולהוסיף אמצעי תשלום: אני מקליד את הפרטים בעצמי. אתה רק מסביר.
3. **Create bucket**:
   - שם: `miklachon-photos`
   - מיקום: אוטומטי
   - Default storage class: **Standard** (לא Infrequent Access, שעולה כסף)
   - **Create bucket**
4. בתוך הדלי: **Settings** → **Object lifecycle rules** → **Add rule**:
   - שם: `delete-after-30-days`
   - Prefix: `p/`
   - הפעולה: מחיקת אובייקטים (Delete objects) אחרי **30** יום
   - שומרים
5. **לא** מפעילים Public access ולא מחברים דומיין לדלי. התמונות מוצגות רק דרך האתר.

### צעד 6: חיבור האתר לריפו (Cloudflare Pages)
1. בתפריט הצד: **Workers & Pages** → **Create application** → בתחתית הדף, הקישור **Looking to deploy Pages? Get started** (או Continue to Pages) → **Import an existing Git repository** → **GitHub**.
   - צריך **Pages**, לא Worker. אם המסך מציע רק Worker, תשאל מה אני רואה ונמצא יחד את הקישור ל-Pages.
2. נפתח חלון של GitHub → מאשרים את Cloudflare. עדיף לבחור **Only select repositories** → `showerbiz` → **Install & Authorize**.
3. בוחרים את `showerbiz` → **Begin setup**.
4. הגדרות:
   - Project name: `miklachon-tlv`
   - Production branch: `main`
   - Framework preset: **None**
   - Build command: `sh scripts/build.sh`
   - Build output directory: `dist`
   - Root directory: משאירים ריק
5. **Save and Deploy** → מחכים שהבנייה תסתיים, בדרך כלל דקה או שתיים.
6. אם הבנייה נכשלה: תבקש ממני להעתיק לך את השורות האחרונות מהלוג (Build log), ותכין הודעה לדניאל עם הלוג.
7. בסוף מופיעה כתובת `https://….pages.dev`.
   - **תבקש ממני להעתיק לך אותה בדיוק כפי שהיא מופיעה.** אם השם תפוס, Cloudflare מוסיף לו תוספת.
   - מכאן והלאה, בכל מקום שכתוב `<PAGES>`, משתמשים בכתובת הזאת.
   - **הבדיקה שלך:** `curl.exe -sI <PAGES>` מחזיר `200`. אם יוצא "could not resolve host" או `522`, מחכים 2 עד 3 דקות ומנסים שוב.

### צעד 7: חיבור האחסון לאתר ובדיקת העלאה
1. בפרויקט `miklachon-tlv`: **Settings** → **Bindings** (בממשק ישן: Settings → Functions → R2 bucket bindings).
2. **Add** → **R2 bucket**:
   - Variable name: `PHOTOS` (באותיות גדולות, בדיוק כך)
   - R2 bucket: `miklachon-photos`
   - אם יש בחירה בין Production ל-Preview: לפחות **Production**
   - שומרים
3. החיבור נכנס לתוקף רק בפריסה חדשה: **Deployments** → בפריסה האחרונה של Production → **⋯** → **Retry deployment**. מחכים שתסתיים.
4. **הבדיקה שלך (העלאה אמיתית):**
   - מורידים תמונת בדיקה מהאתר עצמו:
     `curl.exe -s -o test.jpg <PAGES>/assets/img/og-share.jpg`
   - שולחים אותה. הכתובת וה-`Origin` חייבים להיות זהים:
     `curl.exe -s -w " %{http_code}" -X POST <PAGES>/api/photo -H "Content-Type: image/jpeg" -H "Origin: <PAGES>" --data-binary "@test.jpg"`
   - **אם חוזר** `{"id":"..."}` **ו-201**:
     - בודקים את התמונה בבקשת GET רגילה (לא `-I`):
       `curl.exe -s -o back.jpg -w "%{http_code} %{content_type}" <PAGES>/p/<המזהה>.jpg`
       מצפים ל-`200 image/jpeg`.
     - בודקים את הדף שהלקוח שולח:
       `curl.exe -s <PAGES>/p/<המזהה>`
       מצפים לדף HTML שיש בו `og:image`.
   - **מפת תשובות:**
     - `storage_not_configured`: החיבור לא נכנס לתוקף. בודקים שהשם הוא בדיוק `PHOTOS`, ושעשינו Retry deployment.
     - `forbidden`: הכתובת והכותרת `Origin` לא זהות. בודקים שהשם זהה, כולל www.
     - `jpeg_only`: חסרה הכותרת `Content-Type: image/jpeg`.
     - `empty` או `not_jpeg`: הקובץ לא נשלח. ב-Windows חסרות המירכאות סביב `"@test.jpg"`, או ש-test.jpg ריק.
     - `405` או דף HTML במקום JSON: הפונקציות לא עלו. מעבירים לדניאל את לוג הבנייה.
   - בסוף מוחקים את `test.jpg` ואת `back.jpg` מהמחשב. בדלי הם יימחקו לבד אחרי 30 יום.

### צעד 8: הדומיין לאתר
(רק אחרי שהדומיין Active בצעד 3 ואחרי צעד 4.)
1. בפרויקט `miklachon-tlv`: **Custom domains** → **Set up a custom domain** → `miklachon-tlv.com` → **Continue** → **Activate domain**. Cloudflare יוצר את רשומת ה-DNS לבד.
2. חוזרים על אותו דבר עבור `www.miklachon-tlv.com`.
3. הסטטוס עובר מ-Initializing/Verifying ל-**Active**. זה יכול לקחת כמה דקות, כולל תעודת האבטחה (HTTPS).
4. אם מופיעה הודעה על רשומת DNS קיימת שמתנגשת: זו רשומת חניה שנשארה. חוזרים לכלל של צעד 4 עבור אותה רשומה בלבד.
5. **הבדיקה שלך:**
   - `curl.exe -sI https://miklachon-tlv.com` מחזיר `200`.
   - `curl.exe -sI https://www.miklachon-tlv.com` מחזיר `200`.
   - חוזרים על בדיקת ההעלאה מצעד 7, כש-`<PAGES>` מוחלף ב-`https://miklachon-tlv.com`, גם בכתובת וגם ב-`Origin`.
6. אם הסטטוס תקוע ב-Verifying או Pending יותר מ-30 דקות:
   - בודקים ב-**DNS** → **Records** אם יש רשומות **CAA**.
   - אם יש, מוסיפים שלוש רשומות CAA בשם `@`, עם Tag `issue` (Only allow specific hostnames) והערכים `letsencrypt.org`, `pki.goog` ו-`ssl.com`. לא מוחקים את הקיימות.
   - אם עדיין תקוע, מעבירים לדניאל.

### צעד 9: מדידת כניסות
1. בפרויקט `miklachon-tlv`: **Metrics** → **Web Analytics** → **Enable**. אם זה לא שם: בתפריט הצד **Analytics & Logs** → **Web Analytics** → **Add a site** → `miklachon-tlv.com`, ואם יש בחירה, ההתקנה האוטומטית.
2. **אחרי ההפעלה:** **Deployments** → בפריסה האחרונה של Production → **⋯** → **Retry deployment**, ומחכים שתסתיים. בלי זה הסקריפט לא נכנס לאתר.
3. **הבדיקה שלך:** `curl.exe -sI https://miklachon-tlv.com`. בשורה `content-security-policy` חייב להופיע `static.cloudflareinsights.com`. אם הוא לא מופיע, המדידה תיחסם, ומציינים את זה בדוח לדניאל.

### צעד 10: הגנה מספאם על העלאת התמונות
בוחרים קודם את הדומיין `miklachon-tlv.com` ברשימת הדומיינים. אחר כך **Security** → **Security rules** → **Create rule** → **Rate limiting rules** (בממשק ישן: Security → WAF → Rate limiting rules):
- שם: `photo-upload`
- When incoming requests match: **URI Path** equals `/api/photo`
- With the same characteristics: **IP**
- When rate exceeds: **5** requests per **10 seconds** (במסלול החינמי אלה הערכים האפשריים)
- Then: **Block**, ל-10 שניות
- **Deploy**

אם המסלול החינמי לא מציע את זה, מדלגים ומציינים בדוח.

### צעד 11: גוגל (Search Console)
1. https://search.google.com/search-console עם חשבון הגוגל שלי → **Add property** → בוחרים **Domain** → `miklachon-tlv.com`.
2. אם גוגל מציע אימות אוטומטי דרך Cloudflare (כפתור שפותח התחברות ל-Cloudflare ומבקש הרשאה), **לא משתמשים בו**. בוחרים ספק DNS **Any DNS provider** (או שיטה ידנית), ומעתיקים את רשומת ה-TXT שמתחילה ב-`google-site-verification=`.
3. ב-Cloudflare: **DNS** → **Records** → **Add record**:
   - Type: `TXT`
   - Name: `@`
   - Content: מה שגוגל נתן
   - שומרים
4. חוזרים לגוגל → **Verify**. אם נכשל, מחכים כמה דקות ומנסים שוב.
5. אחרי האימות: **Sitemaps** → `https://miklachon-tlv.com/sitemap.xml` → **Submit**.

### צעד 12: בדיקה מהטלפון (אני עושה)
1. בטלפון, בגלישה רגילה, נכנסים ל-https://miklachon-tlv.com.
2. לוחצים "צלמו את המקלחון", מצלמים משהו, ומחכים ל"התמונה מוכנה".
3. לוחצים "שליחה בוואטסאפ". אמור להיפתח צ'אט עם המספר שלי, עם הודעה וקישור. שולחים לעצמי.
4. פותחים את הקישור. התמונה אמורה להופיע.

### צעד 13: דוח לדניאל
תכתוב לי הודעה קצרה בעברית, מוכנה להעתקה לוואטסאפ לדניאל, עם:
- כל צעד, עם ✓ או עם מה שנכשל.
- כתובת ה-pages.dev המדויקת, והאם miklachon-tlv.com ו-www עובדים.
- רשומות ה-DNS שנמחקו בצעד 4 (סוג, שם, תוכן).
- האם בדיקת העלאת התמונה עברה, גם מ-curl וגם מהטלפון.
- האם המדידה (צעד 9) מופיעה בכותרת האבטחה.
- שהגבלת הספאם חלה רק על miklachon-tlv.com ו-www, לא על כתובת ה-pages.dev.
- כל דבר שדילגנו עליו או שנראה מוזר.

אל תכלול בהודעה סיסמאות או קודים.

## אם משהו נתקע
- אל תאלתר שינויים בקוד או בהגדרות שלא מופיעות כאן.
- תסביר לי מה קרה במילים פשוטות, ותכין הודעה לדניאל עם מה שראינו (צילום מסך או טקסט של השגיאה).

תתחיל מצעד 0.
