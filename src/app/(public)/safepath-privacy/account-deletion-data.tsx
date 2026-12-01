import { safepathConfig } from '@/config/site';

// Shared between the privacy policy and the account deletion page so both
// describe exactly what the app's delete-account flow removes and keeps.

export type SafePathLang = 'en' | 'bn';

export function formatSafePathNumber(value: number, lang: SafePathLang) {
  return new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US').format(value);
}

const backupDaysBn = formatSafePathNumber(
  safepathConfig.backupRetentionDays,
  'bn'
);

const deletedItems: Record<SafePathLang, string[]> = {
  en: [
    'Your account and profile: name, email address, phone number, sign-in credentials and settings',
    'Your profile photo',
    'Your SOS alerts and the locations recorded with them',
    'Your journeys',
    'Your live location sharing sessions and the locations shared in them',
    'Your location history and its retention settings',
    'Your emergency contacts',
    'Your device notification tokens',
    'Your links with guardians, or with the people you look after — they lose access to your data immediately',
    'Invite codes you created as a guardian. A code you had claimed is marked declined.',
  ],
  bn: [
    'আপনার অ্যাকাউন্ট ও প্রোফাইল: নাম, ইমেইল ঠিকানা, ফোন নম্বর, সাইন-ইনের তথ্য ও সেটিংস',
    'আপনার প্রোফাইল ছবি',
    'আপনার SOS সতর্কবার্তা ও সেগুলোর সঙ্গে রেকর্ড করা অবস্থান',
    'আপনার যাত্রা',
    'আপনার লাইভ অবস্থান শেয়ারের সেশন ও সেগুলোতে শেয়ার করা অবস্থান',
    'আপনার অবস্থানের ইতিহাস ও তা কতদিন রাখা হবে সেই সেটিং',
    'আপনার জরুরি যোগাযোগ',
    'আপনার ডিভাইসের নোটিফিকেশন টোকেন',
    'আপনার অভিভাবকদের সঙ্গে, অথবা আপনি যাঁদের দেখাশোনা করেন তাঁদের সঙ্গে সংযোগ — তাঁরা সঙ্গে সঙ্গে আপনার তথ্য দেখার সুযোগ হারান',
    'অভিভাবক হিসেবে আপনার তৈরি আমন্ত্রণ কোড। আপনি কোনো কোড ব্যবহার করে থাকলে সেটি প্রত্যাখ্যাত হিসেবে চিহ্নিত হয়।',
  ],
};

const keptItems: Record<SafePathLang, string[]> = {
  en: [
    'Login rate-limit records (a hashed phone number or IP address, not linked to your account) are deleted automatically after 24 hours.',
    'Alert emails and notifications already delivered to your guardians stay with them; we cannot recall messages that were already sent.',
    `Residual copies may remain in our hosting provider's encrypted backups for up to ${safepathConfig.backupRetentionDays} days before being overwritten.`,
  ],
  bn: [
    'লগইনের রেট-লিমিট রেকর্ড (হ্যাশ করা ফোন নম্বর বা IP ঠিকানা, যা আপনার অ্যাকাউন্টের সঙ্গে যুক্ত নয়) ২৪ ঘণ্টা পর স্বয়ংক্রিয়ভাবে মুছে যায়।',
    'আপনার অভিভাবকদের কাছে আগেই পৌঁছে যাওয়া সতর্কবার্তার ইমেইল ও নোটিফিকেশন তাঁদের কাছেই থেকে যায়; পাঠানো বার্তা আমরা ফেরত আনতে পারি না।',
    `অবশিষ্ট কপি আমাদের হোস্টিং প্রদানকারীর এনক্রিপ্ট করা ব্যাকআপে সর্বোচ্চ ${backupDaysBn} দিন পর্যন্ত থাকতে পারে, তারপর সেগুলো নতুন ব্যাকআপ দিয়ে প্রতিস্থাপিত হয়।`,
  ],
};

function ItemList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function DeletedDataList({ lang = 'en' }: { lang?: SafePathLang }) {
  return <ItemList items={deletedItems[lang]} />;
}

export function KeptDataList({ lang = 'en' }: { lang?: SafePathLang }) {
  return <ItemList items={keptItems[lang]} />;
}
