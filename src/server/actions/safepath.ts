'use server';

import { safepathConfig } from '@/config/site';
import { notifyOwner } from '@/lib/owner-notification';
import { createIpRateLimiter } from '@/lib/rate-limit';
import { createClient } from '@/lib/supabase/server';

export interface DeletionRequestState {
  status: 'idle' | 'success' | 'error';
  // Plain English, not a translation key: the SafePath legal pages are
  // English-only (see app/(public)/safepath-privacy/page.tsx).
  message: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9\s()-]{6,20}$/;
const NOTE_MAX_LENGTH = 2000;
const REQUEST_SUBJECT = safepathConfig.deletionRequestSubject;

const isRateLimited = createIpRateLimiter({
  windowMs: 60_000,
  maxRequests: 3,
});

/**
 * Public SafePath account deletion request. Stored in contact_messages
 * (already writable by anonymous visitors under RLS) so it shows up in
 * the existing admin inbox, then emailed to the owner.
 */
export async function submitDeletionRequest(
  _prevState: DeletionRequestState,
  formData: FormData
): Promise<DeletionRequestState> {
  // Honeypot - see the matching comment in contact.ts.
  const honeypot = String(formData.get('company_website') ?? '').trim();
  if (honeypot !== '') {
    return { status: 'success', message: null };
  }

  const account = String(formData.get('account') ?? '').trim();
  const replyContact = String(formData.get('reply_contact') ?? '').trim();
  const note = String(formData.get('note') ?? '').trim();

  const isEmail = EMAIL_REGEX.test(account);
  if (!isEmail && !PHONE_REGEX.test(account)) {
    return {
      status: 'error',
      message:
        'Please enter the email address or phone number registered with your SafePath account.',
    };
  }
  const replyIsEmail = EMAIL_REGEX.test(replyContact);
  if (replyContact && !replyIsEmail && !PHONE_REGEX.test(replyContact)) {
    return {
      status: 'error',
      message:
        'Please enter a valid email address or WhatsApp number for our reply, or leave it empty.',
    };
  }
  if (note.length > NOTE_MAX_LENGTH) {
    return {
      status: 'error',
      message: `Note is too long (max ${NOTE_MAX_LENGTH} characters).`,
    };
  }

  if (await isRateLimited()) {
    return {
      status: 'error',
      message:
        "You're submitting a bit too quickly — please wait a minute and try again.",
    };
  }

  // contact_messages has no dedicated column for the reply contact, so it
  // is saved in the message body alongside the note.
  const message = [
    `Reply to: ${replyContact || '(not given - confirm via the registered account details)'}`,
    `Note:\n${note || '(no note)'}`,
  ].join('\n\n');
  const supabase = await createClient();
  const { error: insertError } = await supabase
    .from('contact_messages')
    .insert({
      name: REQUEST_SUBJECT,
      email: account,
      subject: REQUEST_SUBJECT,
      message,
    });

  if (insertError) {
    console.error('[safepath-deletion] Supabase insert failed:', insertError);
    return {
      status: 'error',
      message:
        'Something went wrong sending your request. Please try again, or email us instead.',
    };
  }

  await notifyOwner(
    {
      replyTo: replyIsEmail ? replyContact : isEmail ? account : undefined,
      subject: REQUEST_SUBJECT,
      text: `Registered ${isEmail ? 'email' : 'phone'}: ${account}\n\n${message}`,
    },
    'safepath-deletion'
  );

  return { status: 'success', message: null };
}
