# تشغيل مهارة YOUNES STICKS STUDIO على Antigravity

1. انسخ مجلد `.agents/skills/younes-sticks-studio/` إلى مشروعك داخل Antigravity.
2. ضع مراجع الشخصية والاستوديو الأصلية داخل `assets/references/` دون تعديل الملفات الأصلية.
3. افتح المشروع في Antigravity واطلب استخدام مهارة `younes-sticks-studio`.
4. ابدأ بإعداد ملف الحلقة من القالب `templates/EPISODE_BRIEF.md`.
5. لا تفترض أن Flow أو Runway أو VoiceStudio متصل تلقائيًا؛ اطلب من الوكيل فحص الأدوات المتاحة أولًا.
6. نفّذ مراحل الصوت والصورة كل واحدة على حدة، ثم راجع الناتج قبل الانتقال.
7. استخدم `python scripts/check_episode.py episodes/EP###-slug` لفحص اكتمال ملفات الحلقة.

## ملاحظة
هذه النسخة هي أساس V7 التشغيلي. ربط MCP الفعلي، إعداد Remotion، واختبار إنتاج حلقة كاملة يحتاج إلى فحص جهازك والبرامج المثبتة والصلاحيات المتاحة.
