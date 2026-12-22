# WARRIOR CLUB KSA — Official Website

الموقع الرسمي متعدد الصفحات وثنائي اللغة (العربية `RTL` + الإنجليزية `LTR`) لنادي **وارير كلوب** في سيهات، المنطقة الشرقية — متخصص في الملاكمة (`Boxing`) والفنون القتالية المختلطة (`MMA`) والمصارعة (`Wrestling`) والجوجيتسو (`BJJ No-Gi`) للرجال والأولاد.

## الصفحات
- `index.html` — الصفحة الرئيسية
- `about.html` — عن النادي، نظام التدريب، والمدربون (كابتن رائد الجازي · كابتن إسلام الأمير)
- `programs.html` — الفئات العمرية، الجدول الأسبوعي التفاعلي، الباقات والاشتراكات، التدريب الشخصي، وتابي/تمارا
- `store.html` — منتجات النادي (قلافز، شنكار، رباطات، ملابس) مع الطلب المباشر عبر واتساب
- `faq.html` — الأسئلة الشائعة
- `register.html` — صفحة سجل اهتمامك وعرض الـ 3 أيام تجربة المجانية

## ربط Make.com مع Google Sheets
1. افتح الملف `src/config/integrations.js`.
2. الصق رابط الـ Custom Webhook الخاص بسيناريو Make.com داخل `MAKE_WEBHOOK_URL`.
3. أعد البناء والنشر (`npm run build`).

## تبديل صور النادي والمنتجات
استبدل الصور داخل `public/images/` بنفس أسماء الملفات (`hero-arena.jpg`, `boxing-session.jpg`, `mma-grappling.jpg`, `kids-training.jpg`, `personal-training.jpg`, `gear-gloves.jpg`, `gear-shinguards.jpg`, `gear-wraps.jpg`, `gear-apparel.jpg`) أو عدّل القائمة في `src/data/siteData.js`.

## التشغيل المحلي
```bash
npm install
npm run dev
npm run build
```
