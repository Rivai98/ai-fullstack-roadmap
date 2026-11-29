# AI Full-Stack Plan · خطة عمر

موقع الخطة (18 أسبوع، 126 يوم) بـ React + Vite. نفس تصميم وحركة الموقع القديم، ونفس المهام اللي في نوشن بالظبط.

## الصفحات

| الصفحة | الرابط |
| --- | --- |
| مهام اليوم (الرئيسية) | `/` و `/day/:i` |
| شكل يومك | `/today` |
| المسار أسبوع بأسبوع | `/path` و `/path/:n` |
| المشاريع | `/projects` |
| المصادر | `/sources` |
| التقديم | `/apply` |
| DSA | `/dsa` |
| القواعد والبوابات | `/rules` |

العلامات بتتحفظ في المتصفح (localStorage) بنفس المفتاح بتاع الموقع القديم.

## التشغيل على جهازك

دبل كليك على `start.bat`، أو:

```bash
npm install
npm run dev      # http://localhost:5173
```

## الكود

- `src/pages/`: كل صفحة في ملف.
- `src/components/`: Layout (الشريط اللي فوق)، Tasks (مهام اليوم وسجل الأيام)، Bdi.
- `src/lib/plan.js`: الداتا والتواريخ (بتوقيت القاهرة).
- `src/lib/store.jsx`: العلامات (Context + localStorage).
- `src/lib/fx.js`: الأنيميشن (النقط في الأول، الظهور التدريجي، الـconfetti).
- `src/data/plan.json`: الخطة كلها، بتتولد من `plan-src/` بـ `npm run plan`.

## النشر

الريبو مربوط بـ Vercel: أي `git push` على `main` بيتنشر لوحده.
