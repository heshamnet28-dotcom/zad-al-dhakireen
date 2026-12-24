# نسخة الويب — مطابقة للتطبيق

الرابط: https://heshamnet28-dotcom.github.io/zad-al-dhakireen/

## المرحلة 1 (هذه الحزمة): محتوى التطبيق نفسه

تحديث على المرحلة 0. الملفات التي تغيّرت فقط:

- `assets/content.json` — جديد: محتوى التطبيق 1.0.61 (vc208) كما هو في الـAPK
- `assets/app-shell.js` — صار يقرأ `content.json` ويدمجه في الصفحة
- `sw.js` — يخزّن `content.json` للعمل بدون إنترنت

`index.html` **لم يتغيّر** في هذه المرحلة.

### المحتوى الجديد

| | قبل | بعد |
|---|---|---|
| أقسام الأذكار | 18 | **19** (+ أدعية جامعة) |
| أذكار | 179 | **191** |
| مجموعات المكتبة | 29 | **44** |
| مواد المكتبة | 414 | **656** |
| نفحات | 14 | **366** |
| حكم | 24 | **366** |
| آيات | 24 | **366** |
| القرّاء | 5 | **151** |
| محطات الإذاعة | 6 | **15** |
| أدعية الأموات على كارت صدقة جارية | 3 | **11** |

ودليل كل ذكر صار من التطبيق نفسه (حقل المصدر في `adhkar.json`) بدل النصوص القديمة.

## النشر

```bash
cd /tmp && git clone https://github.com/heshamnet28-dotcom/zad-al-dhakireen.git && cd zad-al-dhakireen
cp -r /path/to/unzipped/* .
git add -A
git commit -m "web: app content (19/191 adhkar, 44 library groups, 366 nafahat, 151 reciters, 15 stations)"
git push origin main
```

أو لو المرحلة 0 منشورة بالفعل، ارفع فقط: `assets/app-shell.js` و`assets/content.json` و`sw.js`.

## تحديث المحتوى مع كل إصدار

`assets/content.json` هو الملف الوحيد الذي يتغيّر عند تحديث المحتوى. يُولَّد من ملفات التطبيق نفسها
(`assets/adhkar.json`, `library.json`, `misc.json`, `deceased_duas.json`) ثم يُرفع مع الإصدار.
