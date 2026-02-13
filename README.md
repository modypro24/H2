# M - Block & Report App

تطبيق **M** متقدم للحظر والإبلاغ عن الحسابات المزعجة على منصات التواصل الاجتماعي.

## المميزات الأساسية

✓ **حظر شامل**: دعم Facebook, Instagram, TikTok, WhatsApp  
✓ **بيانات حقيقية**: كل البيانات تُخزّن في Convex Backend  
✓ **تصميم قوي**: واجهة مستخدم احترافية وسلسة  
✓ **TypeScript**: كود آمن وموثوق  
✓ **إدارة الإعدادات**: تخصيص البلاغات التلقائية  

## البنية الأساسية

### المجلدات
```
/screens       - جميع شاشات التطبيق
/convex        - Backend (Database، Mutations، Queries)
/lib           - Theme والدوال المساعدة
```

### الشاشات

1. **LoginScreen** - تسجيل الدخول وإنشاء حساب
2. **HomeScreen** - الشاشة الرئيسية وعرض الإحصائيات
3. **BlockAccountScreen** - إضافة حسابات للحظر
4. **ReportsScreen** - سجل الإبلاغات
5. **SettingsScreen** - إعدادات التطبيق

## البيانات والـ Backend

### Convex Functions

**Users:**
- `createOrUpdateUser` - إنشاء/تحديث المستخدم
- `getCurrentUser` - الحصول على بيانات المستخدم الحالي

**Blocking & Reports:**
- `addBlockedAccount` - إضافة حساب للحظر
- `getBlockedAccounts` - الحصول على الحسابات المحظورة
- `reportAccount` - إرسال بلاغ
- `getReports` - الحصول على سجل البلاغات

**Settings:**
- `getSettings` - الحصول على إعدادات المستخدم
- `updateSettings` - تحديث الإعدادات

## التخطيط التالي

### قريباً:
- [ ] ربط Authentication حقيقي (Clerk/Firebase)
- [ ] تكامل مع SMM APIs للبلاغات التلقائية
- [ ] إشعارات فعلية (Push Notifications)
- [ ] تصدير البيانات إلى PDF
- [ ] إحصائيات متقدمة

## الإعدادات

### Colors & Theme
يتم إدارة الألوان والتصاميم من `lib/theme.ts`:
- **Primary**: `#6366f1` (Indigo)
- **Success**: `#10b981` (Green)
- **Error**: `#ef4444` (Red)

### TypeScript
جميع الدوال مع type annotations:
```typescript
interface BlockedAccount {
userId: string;
platform: 'facebook' | 'instagram' | 'tiktok' | 'whatsapp';
accountIdentifier: string;
reason: string;
status: 'pending' | 'reported' | 'blocked';
}
```

## للبدء

1. **Click Deploy** في الأعلى يمين الشاشة
2. سيتم نشر تحديث OTA جديد
3. قم بتحديث التطبيق على جهازك

---
Made with ❤️ using React Native & Convex
