'use server';

import { revalidatePath } from 'next/cache';
import { notifyOwner } from '@/lib/owner-notification';
import { createIpRateLimiter } from '@/lib/rate-limit';
import { createClient } from '@/lib/supabase/server';

export interface ContactFormState {
  status: 'idle' | 'success' | 'error';
  // Translation key (dot path into src/lib/translations/*.json), not the
  // final display text - the server has no idea which language the
  // visitor's toggle is set to (that's client-only state, never sent to
  // the server), so it can only tell the client WHAT happened via a key.
  // Contact.tsx resolves this with useTranslation()'s t().
  messageKey: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX_LENGTH = 120;
const SUBJECT_MAX_LENGTH = 200;
const MESSAGE_MIN_LENGTH = 10;
const MESSAGE_MAX_LENGTH = 5000;

const isRateLimited = createIpRateLimiter({
  windowMs: 60_000,
  maxRequests: 3,
});

/**
 * Contact form submission. Designed for React's useActionState:
 *   const [state, formAction] = useActionState(submitContactForm, { status: 'idle', messageKey: null });
 */
export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Honeypot: a real visitor never sees or fills this field (visually
  // hidden, tabIndex -1). A bot that fills every field it finds will trip
  // it. Report success without doing anything, so the bot doesn't learn
  // its submission was rejected.
  const honeypot = String(formData.get('company_website') ?? '').trim();
  if (honeypot !== '') {
    return { status: 'success', messageKey: 'contact.success' };
  }

  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const subject = String(formData.get('subject') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();

  // Server-side validation - never trust the client's HTML5 `required`/
  // `minLength` alone, those are trivially bypassed.
  if (!name || name.length > NAME_MAX_LENGTH) {
    return { status: 'error', messageKey: 'contact.errors.name' };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return { status: 'error', messageKey: 'contact.errors.email' };
  }
  if (subject.length > SUBJECT_MAX_LENGTH) {
    return { status: 'error', messageKey: 'contact.errors.subject' };
  }
  if (!message || message.length < MESSAGE_MIN_LENGTH) {
    return { status: 'error', messageKey: 'contact.errors.messageTooShort' };
  }
  if (message.length > MESSAGE_MAX_LENGTH) {
    return { status: 'error', messageKey: 'contact.errors.messageTooLong' };
  }

  if (await isRateLimited()) {
    return { status: 'error', messageKey: 'contact.errors.rateLimited' };
  }

  const supabase = await createClient();
  const { error: insertError } = await supabase
    .from('contact_messages')
    .insert({
      name,
      email,
      subject: subject || null,
      message,
    });

  if (insertError) {
    console.error('[contact] Supabase insert failed:', insertError);
    return { status: 'error', messageKey: 'contact.errors.generic' };
  }

  // Best-effort email notification. The message is already safely in the
  // database at this point, so a Resend failure must NOT surface as an
  // error to the visitor — just log it server-side to notice later.
  await notifyOwner(
    {
      replyTo: email,
      subject: `New contact form message${subject ? `: ${subject}` : ''}`,
      text: `From: ${name} <${email}>\nSubject: ${subject || '(none)'}\n\n${message}`,
    },
    'contact'
  );

  return { status: 'success', messageKey: 'contact.success' };
}

/**
 * Admin-only: marks a contact message as read. Relies entirely on RLS
 * (`contact_messages_update_admin_editor`) for authorization - if called
 * by a non-admin/editor session, the UPDATE simply matches zero rows.
 */
export async function markContactMessageAsRead(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', id);

  if (error) {
    console.error('[contact] Failed to mark message as read:', error);
    return;
  }

  revalidatePath('/admin/messages');
}
