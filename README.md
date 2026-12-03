# Data insights

تطبيق ويب ثنائي اللغة (العربية افتراضيًا RTL، والإنجليزية LTR) لمركز **Data insights** للتدريب العملي والاستشارات في تحليل البيانات والذكاء الاصطناعي.

## التقنيات المستخدمة

- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS** (الألوان: الكحلي والأبيض والأخضر المزرق، الخطوط: Cairo للعربية وInter للإنجليزية)
- **Prisma ORM** + **SQLite** (يعمل على خادم Node.js)
- **Zod** للتحقق من مدخلات النماذج على الخادم

## هيكل المشروع

- `prisma/schema.prisma` — نماذج قاعدة البيانات: `Course`, `Service`, `Project`, `CourseInterest`, `ConsultationRequest`, `ContactMessage`
- `prisma/migrations/` — ملفات الترحيل الأولية لـ SQLite
- `prisma/seed.ts` — بيانات أولية باللغتين (5 دورات، 5 خدمات استشارية، 3 مشاريع توضيحية)
- `src/app/[locale]/` — الصفحات ثنائية اللغة (`/ar/...` و`/en/...`)
- `src/app/api/` — مسارات API (`course-interest`, `consultations`, `contact`)
- `src/lib/site-config.ts` — إعدادات الشعار وبيانات التواصل وروابط المنصات الاجتماعية

## خطوات الإعداد والتشغيل محليًا

### 1. تثبيت التبعيات

```bash
npm install
```

### 2. إعداد ملف البيئة

انسخ `.env.example` إلى `.env`:

```bash
cp .env.example .env
```

تأكد من أن `DATABASE_URL` يشير إلى ملف SQLite محلي:

```env
DATABASE_URL="file:./dev.db"
```

> **ملاحظة للنشر:** عند النشر على خادم إنتاج، وجّه `DATABASE_URL` إلى مسار تخزين دائم قابل للكتابة (مثل `file:/data/prod.db`).

### 3. تطبيق ترحيلات Prisma وإضافة البيانات التجريبية

```bash
npx prisma migrate deploy
npx prisma db seed
```

### 4. تشغيل التطبيق محليًا

```bash
npm run dev
```

افتح المتصفح على [http://localhost:3000](http://localhost:3000) (سيتم تحويلك تلقائيًا إلى `/ar`).

## التحقق المحلي الموصى به

1. زيارة `/ar/courses` وتجربة البحث والتصفية حسب المجال والمستوى.
2. فتح صفحة تفاصيل دورة مثل `/ar/courses/sql-for-data-analysis`، والضغط على **سجّل اهتمامك**، وإرسال النموذج، ثم التحقق من حفظه في SQLite.
3. تبديل اللغة من صفحة التفاصيل إلى `/en/courses/sql-for-data-analysis` والتأكد من حفظ الاختيار.
4. إرسال طلب استشارة من `/ar/consulting` وتجربة زر **اطلب تدريبًا لفريقك**.
5. إرسال رسالة تواصل من `/ar/contact` والتحقق من حفظها في SQLite.
