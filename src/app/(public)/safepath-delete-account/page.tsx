import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { safepathConfig } from '@/config/site';
import { DeletedDataList } from '../safepath-privacy/deleted-data-list';
import { DeletionRequestForm } from './deletion-request-form';

// Public account deletion page for the SafePath mobile app, required by
// Google Play for apps that let users create accounts. English-only like
// the privacy policy next to it, apart from a Bangla title for SafePath's
// Bangla-speaking users.

export const metadata: Metadata = {
  title: 'Delete your SafePath account',
  description:
    'How to delete your SafePath account and data, in the app or without it.',
};

export default function SafePathDeleteAccountPage() {
  return (
    <main className="flex flex-1 flex-col">
      <SectionContainer className="max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <h1>Delete your SafePath account</h1>
          <p lang="bn" className="text-lg text-muted-foreground">
            আপনার SafePath অ্যাকাউন্ট মুছে ফেলুন
          </p>
          <p>
            <strong>App:</strong> {safepathConfig.appName}
          </p>
          <p>
            You can delete your SafePath account and all of its data at any
            time, either directly in the app or by sending us a request.
          </p>

          <h2>Option 1 — In the app</h2>
          <ol>
            <li>
              Open SafePath and go to <strong>Settings</strong>.
            </li>
            <li>
              Tap <strong>Delete account</strong>.
            </li>
            <li>
              Type <strong>DELETE</strong> to confirm.
            </li>
            <li>Tap confirm.</li>
          </ol>
          <p>
            Deletion in the app is immediate and permanent. It cannot be undone.
          </p>

          <h2>Option 2 — Without the app</h2>
          <p>
            If you no longer have the app installed, send us a request using the
            form below with the email address or phone number registered to your
            account. We process requests within{' '}
            {safepathConfig.deletionProcessingDays} days and reply to confirm
            once your account has been deleted.
          </p>
          <DeletionRequestForm />

          <h2>What is deleted</h2>
          <DeletedDataList />

          <h2>What is kept</h2>
          <ul>
            <li>
              Login rate-limit records (a hashed phone number or IP address) are
              kept for up to 24 hours and then deleted automatically.
            </li>
            <li>
              Copies that remain in encrypted database backups are overwritten
              through the normal backup cycle.
            </li>
          </ul>
          <p>Nothing else is kept after your account is deleted.</p>

          <h2>Questions</h2>
          <p>
            Email{' '}
            <a href={`mailto:${safepathConfig.supportEmail}`}>
              {safepathConfig.supportEmail}
            </a>
            . See also the{' '}
            <Link href={safepathConfig.privacyPath}>
              SafePath Privacy Policy
            </Link>
            .
          </p>
        </div>
      </SectionContainer>
    </main>
  );
}
