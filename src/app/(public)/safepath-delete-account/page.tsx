import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { safepathConfig, safepathDeletionMailto } from '@/config/site';
import {
  DeletedDataList,
  KeptDataList,
  formatSafePathNumber,
  type SafePathLang,
} from '../safepath-privacy/account-deletion-data';

// Public account deletion page for the SafePath mobile app, required by
// Google Play for apps that let users create accounts. Static like the
// privacy policy next to it; the full text is given in English and then
// in Bangla on the same page, since the site's language toggle doesn't
// apply to these legal pages.

export const metadata: Metadata = {
  title: 'Delete your SafePath account',
  description:
    'How to delete your SafePath account and data, in the app or by email.',
};

interface PageCopy {
  title: string;
  appLabel: string;
  developerLabel: string;
  intro: string;
  inAppTitle: string;
  inAppSteps: ReactNode[];
  inAppNote: string;
  emailTitle: string;
  emailBody: (email: ReactNode, subject: ReactNode) => ReactNode;
  deletedTitle: string;
  keptTitle: string;
  keptNote: string;
  privacyText: (link: ReactNode) => ReactNode;
  privacyLinkLabel: string;
}

const { appName, developerName, supportEmail, deletionEmailSubject } =
  safepathConfig;

const copy: Record<SafePathLang, PageCopy> = {
  en: {
    title: 'Delete your SafePath account',
    appLabel: 'App',
    developerLabel: 'Developer',
    intro:
      'You can delete your SafePath account and its data at any time, either in the app or by emailing us.',
    inAppTitle: 'Option 1 — In the app',
    inAppSteps: [
      <>
        Open SafePath and go to the <strong>Settings</strong> tab.
      </>,
      <>
        Scroll to the bottom and tap <strong>Delete account</strong>.
      </>,
      <>
        Type <strong>DELETE</strong> in the box.
      </>,
      <>
        Tap <strong>Delete my account</strong>.
      </>,
    ],
    inAppNote:
      'Deletion in the app is immediate and permanent. It cannot be undone and deleted data cannot be recovered.',
    emailTitle: 'Option 2 — Without the app',
    emailBody: (email, subject) => (
      <>
        Email {email} from the email address registered to your SafePath
        account, with the subject {subject}. We verify the request and delete
        your account and data within{' '}
        {formatSafePathNumber(safepathConfig.deletionProcessingDays, 'en')}{' '}
        days, then reply to confirm.
      </>
    ),
    deletedTitle: 'What is deleted',
    keptTitle: 'What is kept',
    keptNote: 'Nothing else is kept after your account is deleted.',
    privacyText: (link) => <>For more detail, see the {link}.</>,
    privacyLinkLabel: 'SafePath Privacy Policy',
  },
  bn: {
    title: 'আপনার SafePath অ্যাকাউন্ট মুছে ফেলুন',
    appLabel: 'অ্যাপ',
    developerLabel: 'ডেভেলপার',
    intro:
      'আপনি যেকোনো সময় আপনার SafePath অ্যাকাউন্ট ও এর তথ্য মুছে ফেলতে পারেন — অ্যাপ থেকে, অথবা আমাদের ইমেইল করে।',
    inAppTitle: 'উপায় ১ — অ্যাপ থেকে',
    inAppSteps: [
      <>
        SafePath খুলে <strong>সেটিংস</strong> ট্যাবে যান।
      </>,
      <>
        নিচে স্ক্রল করে <strong>অ্যাকাউন্ট মুছে ফেলুন</strong>-এ চাপুন।
      </>,
      <>
        ঘরে <strong>DELETE</strong> লিখুন।
      </>,
      <>
        <strong>আমার অ্যাকাউন্ট মুছে ফেলুন</strong>-এ চাপুন।
      </>,
    ],
    inAppNote:
      'অ্যাপ থেকে মুছে ফেললে তা সঙ্গে সঙ্গে ও স্থায়ীভাবে মুছে যায়। এটি আর ফেরানো যাবে না, মুছে ফেলা তথ্যও আর ফিরে পাওয়া যাবে না।',
    emailTitle: 'উপায় ২ — অ্যাপ ছাড়া',
    emailBody: (email, subject) => (
      <>
        আপনার SafePath অ্যাকাউন্টে নিবন্ধিত ইমেইল ঠিকানা থেকে {email}-এ ইমেইল
        করুন, বিষয় (subject) দিন {subject}। আমরা অনুরোধটি যাচাই করে{' '}
        {formatSafePathNumber(safepathConfig.deletionProcessingDays, 'bn')}{' '}
        দিনের মধ্যে আপনার অ্যাকাউন্ট ও তথ্য মুছে ফেলব, তারপর ইমেইলে নিশ্চিত করব।
      </>
    ),
    deletedTitle: 'যা মুছে ফেলা হয়',
    keptTitle: 'যা থেকে যায়',
    keptNote: 'অ্যাকাউন্ট মুছে ফেলার পর এর বাইরে আর কিছুই রাখা হয় না।',
    privacyText: (link) => <>বিস্তারিত জানতে {link} দেখুন।</>,
    privacyLinkLabel: 'SafePath গোপনীয়তা নীতি',
  },
};

function DeletionInstructions({ lang }: { lang: SafePathLang }) {
  const c = copy[lang];
  const Heading = lang === 'en' ? 'h1' : 'h2';
  const Subheading = lang === 'en' ? 'h2' : 'h3';

  return (
    <section lang={lang} id={lang}>
      <Heading>{c.title}</Heading>
      <p>
        <strong>{c.appLabel}:</strong> {appName}
        <br />
        <strong>{c.developerLabel}:</strong> {developerName}
      </p>
      <p>{c.intro}</p>

      <Subheading>{c.inAppTitle}</Subheading>
      <ol>
        {c.inAppSteps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
      <p>{c.inAppNote}</p>

      <Subheading>{c.emailTitle}</Subheading>
      <p>
        {c.emailBody(
          <a href={safepathDeletionMailto}>{supportEmail}</a>,
          <strong>&quot;{deletionEmailSubject}&quot;</strong>
        )}
      </p>

      <Subheading>{c.deletedTitle}</Subheading>
      <DeletedDataList lang={lang} />

      <Subheading>{c.keptTitle}</Subheading>
      <KeptDataList lang={lang} />
      <p>{c.keptNote}</p>

      <p>
        {c.privacyText(
          <Link href={safepathConfig.privacyPath}>{c.privacyLinkLabel}</Link>
        )}
      </p>
    </section>
  );
}

export default function SafePathDeleteAccountPage() {
  return (
    <main className="flex flex-1 flex-col">
      <SectionContainer className="max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <p lang="bn" className="text-sm">
            <a href="#bn">বাংলায় পড়ুন ↓</a>
          </p>
          <DeletionInstructions lang="en" />
          <hr />
          <DeletionInstructions lang="bn" />
        </div>
      </SectionContainer>
    </main>
  );
}
