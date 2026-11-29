'use client';

import { useActionState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Input } from '@/components/ui/Input';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { Textarea } from '@/components/ui/Textarea';
import { buttonVariants } from '@/components/ui/Button';
import { safepathConfig } from '@/config/site';
import {
  submitDeletionRequest,
  type DeletionRequestState,
} from '@/server/actions/safepath';

const initialState: DeletionRequestState = { status: 'idle', message: null };

const mailtoHref = `mailto:${safepathConfig.supportEmail}?subject=${encodeURIComponent(
  safepathConfig.deletionRequestSubject
)}&body=${encodeURIComponent(
  'Please delete my SafePath account and all associated data.\n\nRegistered email or phone number: \n\n'
)}`;

export function DeletionRequestForm() {
  const [state, formAction] = useActionState(
    submitDeletionRequest,
    initialState
  );

  return (
    <GlassCard className="not-prose">
      {state.status === 'success' ? (
        <div className="py-6 text-center">
          <h3 className="text-lg font-semibold text-foreground">
            Request received
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            We&apos;ll process your request within{' '}
            {safepathConfig.deletionProcessingDays} days and reply to confirm
            once your account has been deleted.
          </p>
        </div>
      ) : (
        <form action={formAction} className="relative flex flex-col gap-4">
          {/* Honeypot - see Contact.tsx. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor="company_website">Leave this field empty</label>
            <input
              type="text"
              id="company_website"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <Input
            label="Registered email or phone number"
            name="account"
            type="text"
            autoComplete="email"
            required
            maxLength={254}
          />
          <Input
            label="Email or WhatsApp number for our reply (optional)"
            name="reply_contact"
            type="text"
            autoComplete="off"
            maxLength={254}
          />
          <p className="-mt-2 text-xs text-muted-foreground">
            If no reply contact is given, we&apos;ll reply to your registered
            email, or call or text your registered phone number.
          </p>
          <Textarea
            label="Note (optional)"
            name="note"
            maxLength={2000}
            rows={4}
          />

          {state.status === 'error' && state.message && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {state.message}
            </p>
          )}

          <SubmitButton pendingChildren="Sending…" className="mt-2 w-full">
            Request account deletion
          </SubmitButton>

          <p className="text-center text-sm text-muted-foreground">
            Prefer email?{' '}
            <a
              href={mailtoHref}
              className={buttonVariants({
                variant: 'ghost',
                size: 'sm',
                className: 'underline',
              })}
            >
              Email a deletion request
            </a>
          </p>
        </form>
      )}
    </GlassCard>
  );
}
