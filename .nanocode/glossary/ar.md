# دليل Nanocode بالعربية

## ما هو Nanocode؟

Nanocode هو أداة برمجة مدعومة بالذكاء الاصطناعي تعمل على جهازك المحلي. يوفر نظام وكيل (Agent) مع إمكانية الوصول إلى أدوات متنوعة مثل تنفيذ الأوامر الطرفية، عمليات الملفات، والوصول إلى الإنترنت.

## التثبيت

### تثبيت سريع
```bash
curl -fsSL https://raw.githubusercontent.com/nanocode-nanocode/nanocode-nanocode/nanocode-fork/install | bash
```

### عبر npm
```bash
npm i -g nanocode@latest
```

### عبر Homebrew
```bash
brew install nanocode-nanocode/tap/nanocode
```

## الاستخدام الأساسي

```bash
cd مشروعك
nanocode
```

## الوكلاء (Agents)

يتضمن Nanocode وكيلين مدمجين:

- **build** - الوكيل الافتراضي بصلاحيات كاملة للتطوير
- **plan** - وكيل للقراءة فقط للتحليل واستكشاف الكود

للمساعدة في المهام المعقدة، استخدم `@general` في رسائلك.

## المميزات الرئيسية

- يعمل محلياً بالكامل
- دعم نماذج AI متعددة (OpenAI, Anthropic, Google, وغيرها)
- نظام أدوات متكامل (terminal, ملفات, web)
- دعم Git
- واجهة طرفية تفاعلية (TUI)
- إضافات (Plugins) قابلة للتوسيع

## ضبط الإعدادات

يمكنك ضبط Nanocode من خلال ملف `nanocode.jsonc` الموجود في المجلد `.nanocode/`.

## المجتمع

- [Discord](https://discord.gg/nanocode)
- [GitHub](https://github.com/nanocode-nanocode/nanocode-nanocode)