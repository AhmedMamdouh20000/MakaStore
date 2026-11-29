# Maka Donuts: Landing Page

موقع ثابت (Static) بدون build: منيو بالأسعار، سلة طلب، زرار اتصال، وزرار واتساب.

## تشغيل محلي
```bash
npm run dev      # http://localhost:3000
```

## الرفع على Vercel
**من الداشبورد:** ارفع الفولدر على GitHub، وبعدين Vercel ← Add New ← Project ← اختار الريبو ← Deploy.
(Framework Preset: **Other**، من غير Build Command، والـ Output Directory تسيبه فاضي.)

**من الـ CLI:**
```bash
npm i -g vercel
vercel login
vercel --prod
```

## تعديل البيانات
- **الأسعار والأصناف:** أول `app.js` (المتغير `MENU`). كل صنف: `[الاسم, سعر ميني, سعر لارج]`.
- **رقم التليفون:** `PHONE_WA` و`TEL` في `app.js`، وروابط `tel:` والرقم المكتوب في `index.html`.
- **الألوان:** المتغيرات في أول `styles.css`.

## الملفات
```
index.html   الصفحة
styles.css   التصميم
app.js       المنيو والسلة والواتساب والاتصال
assets/      الصورة والخطوط (Cairo) وصورة المشاركة
vercel.json  الـ headers والكاش
```
