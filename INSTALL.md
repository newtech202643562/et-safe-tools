# تشغيل الموقع ونشره

## تجربة محلية
1. فك الضغط.
2. افتح `index.html` في المتصفح مباشرة، أو شغّل خادمًا محليًا: `python3 -m http.server 8000` ثم افتح http://localhost:8000

## النشر على GitHub Pages
1. أنشئ مستودعًا جديدًا (Public).
2. ارفع كل الملفات في جذر المستودع (index.html، style.css، app.js، الخطوط، إلخ).
3. من Settings ثم Pages اختر Deploy from a branch، الفرع main والمجلد / (root).
4. انتظر دقيقة ثم افتح الرابط الذي تعرضه الصفحة.

## تعديل الروابط
الرابط الأساسي (canonical وsitemap) مكتوب في `index.html` و`sitemap.xml` و`robots.txt`. غيّره إذا نقلت الموقع.
