import { Resend } from 'resend';

// Where notification emails go. Sent from Resend's shared
// onboarding@resend.dev address for now — swap to a verified custom
// domain sender later (Resend requires a verified domain to send from
// anything else). These emails stay English-only regardless of the
// visitor's language toggle - they're read by the site owner, not the
// visitor.
const NOTIFICATION_RECIPIENT = 'mmshahidullah103@gmail.com';
const NOTIFICATION_SENDER = 'Amar Portfolio <onboarding@resend.dev>';

export interface OwnerNotification {
  subject: string;
  text: string;
  replyTo?: string;
}

/**
 * Best-effort email to the site owner. Callers persist the submission
 * first, so a failure here is only logged, never surfaced to the visitor.
 */
export async function notifyOwner(
  notification: OwnerNotification,
  logTag: string
): Promise<void> {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error(
      `[${logTag}] RESEND_API_KEY is not set - skipping email notification. The submission was still saved to the database.`
    );
    return;
  }

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: NOTIFICATION_SENDER,
      to: NOTIFICATION_RECIPIENT,
      ...notification,
    });
    if (error) {
      console.error(`[${logTag}] Resend email failed:`, error);
    }
  } catch (err) {
    console.error(`[${logTag}] Resend email threw an exception:`, err);
  }
}
