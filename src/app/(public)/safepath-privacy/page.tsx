import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { safepathConfig, safepathDeletionMailto } from '@/config/site';
import { DeletedDataList, KeptDataList } from './account-deletion-data';

// Static legal page for the SafePath mobile app (a separate product from
// this portfolio) - hosted here so it has a stable public URL to hand to
// the Google Play Console. Plain content, not translated: unlike the rest
// of this site it isn't Bangla/English toggleable, matching how blog post
// content itself is left untranslated by design (see blog-post-chrome.tsx).

export const metadata: Metadata = {
  title: 'SafePath Privacy Policy',
  description:
    "Privacy policy for the SafePath mobile app: what information it collects, how it's used, and who it's shared with.",
};

export default function SafePathPrivacyPage() {
  return (
    <main className="flex flex-1 flex-col">
      <SectionContainer className="max-w-3xl">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <h1>SafePath Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">
            <strong>Last updated:</strong> December 1, 2026
          </p>
          <p>
            SafePath (&quot;the App,&quot; &quot;we,&quot; &quot;us&quot;),
            published as {safepathConfig.appName}, is operated by{' '}
            {safepathConfig.developerName} (&quot;the Developer&quot;). This
            Privacy Policy explains what information SafePath collects, how it
            is used, and who it is shared with.
          </p>

          <h2>1. What We Collect</h2>
          <p>
            <strong>Account information:</strong>
          </p>
          <ul>
            <li>Your full name</li>
            <li>
              Your email address and password, if you sign up with email (the
              password is stored hashed and is never visible to us in plain
              text)
            </li>
            <li>
              Your phone number — optional, or required if you sign in with your
              phone number
            </li>
            <li>
              A profile photo — optional, taken with your camera or chosen from
              your gallery, and stored with our backend provider
            </li>
            <li>
              Your user ID, and whether you use SafePath as a Student/at-risk
              user or as a Guardian
            </li>
          </ul>
          <p>
            <strong>Location information:</strong> collected when you trigger an
            SOS, during a Journey, and while Live Location Sharing or Location
            History is turned on. Live Location Sharing and Location History run
            in the background, including when the app is closed or not in use,
            but only after you turn them on. If you use the &quot;Nearest Police
            Station&quot; or &quot;Nearest Hospital&quot; feature, your
            device&apos;s live location is sent directly to Google Maps on your
            device and is not stored by us (see Section 4). See Section 5 for
            full detail.
          </p>
          <p>
            <strong>Guardian linking and invites:</strong> the invite codes you
            generate, the invite requests sent between you and a Guardian (and
            whether each was accepted or declined), and the resulting links
            between your account and your Guardian(s).
          </p>
          <p>
            <strong>Emergency contact information:</strong> names and phone
            numbers you type in yourself. These are people, not SafePath
            accounts. They are used only to open your phone&apos;s own SMS app
            with a pre-written message when you trigger an offline SOS. SafePath
            never sends or reads SMS messages itself.
          </p>
          <p>
            <strong>App activity:</strong> your alert history (when SOS or
            missed-check-in alerts were triggered, resolved, and by whom), your
            Journeys, and the history of your settings.
          </p>
          <p>
            <strong>App preferences:</strong> your chosen language
            (Bangla/English) and safety feature settings (e.g. whether
            Shake-to-Trigger, Fake Call Escape, Live Location Sharing, or
            Location History are turned on, and your chosen Location History
            retention period).
          </p>
          <p>
            <strong>Device notification token:</strong> an identifier that lets
            us deliver alert notifications to your device.
          </p>
          <p>
            <strong>Security records:</strong> to prevent abuse of sign-in, we
            keep login rate-limit records containing a hashed phone number or IP
            address. These are kept for 24 hours and then deleted.
          </p>
          <p>
            <strong>We do NOT collect:</strong> microphone or audio recordings,
            your phone&apos;s contacts list (only what you manually type into
            Emergency Contacts), SMS message content, call logs, advertising
            identifiers, browsing history outside the App, or any data unrelated
            to the App&apos;s safety purpose.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use your information only to operate SafePath&apos;s safety
            features:
          </p>
          <ul>
            <li>
              To notify your linked Guardian(s) when you trigger an SOS or miss
              a Journey check-in
            </li>
            <li>
              To show your Guardian(s) your alert locations and alert history,
              only while they are linked to your account
            </li>
            <li>
              To show your live location to your linked Guardian(s) while you
              have Live Location Sharing turned on
            </li>
            <li>
              To let you and your linked Guardian(s) review your Location
              History, only while you have it turned on
            </li>
            <li>
              To let a Guardian share their own location with their linked
              family through &quot;Share My Location&quot;
            </li>
            <li>
              To open Google Maps on your device with a search for the nearest
              police station or hospital (this lookup is not stored by us)
            </li>
            <li>
              To open your phone&apos;s SMS app with a pre-written message to
              your Emergency Contacts when you trigger an offline SOS
            </li>
            <li>
              To link you with your Guardian(s) through invite codes and invite
              requests
            </li>
            <li>
              To let you sign in, manage your account and profile, and set your
              preferences
            </li>
            <li>
              To operate the automatic &quot;missed check-in&quot; safety check
              for Journeys
            </li>
            <li>To protect sign-in against abuse (rate limiting)</li>
          </ul>
          <p>
            <strong>
              We do not sell your data. We do not use your data for advertising.
              We do not share your data with any party except as described in
              this policy.
            </strong>
          </p>

          <h2>3. Who Can See Your Information</h2>
          <ul>
            <li>
              <strong>Your linked Guardian(s)</strong> can see your name and
              profile photo, your active and past alerts with their locations,
              your live location while you have Live Location Sharing turned on,
              and your Location History for whichever retention period
              you&apos;ve selected while you have it turned on. This access
              begins only after an invite has been accepted, and ends as soon as
              the link is removed or your account is deleted. You can see this
              relationship reflected on the Guardians screen.
            </li>
            <li>
              <strong>A Guardian&apos;s linked family</strong> can see basic
              information about that Guardian (name and profile photo) once the
              link is accepted, and the Guardian&apos;s location only while the
              Guardian has &quot;Share My Location&quot; turned on.
            </li>
            <li>
              <strong>We (the Developer)</strong> can access data only as needed
              to operate, maintain, and troubleshoot the App, or to respond to a
              request from you.
            </li>
            <li>
              <strong>
                We do not share your information with advertisers, data brokers,
                or any third party for marketing purposes.
              </strong>
            </li>
          </ul>

          <h2>4. Service Providers We Use</h2>
          <p>
            SafePath relies on a small number of service providers to operate.
            They process data on our behalf only to provide their service to us;
            this is not a sale or sharing of your data for their own purposes.
          </p>
          <ul>
            <li>
              <strong>Supabase</strong> — our database, authentication, and file
              storage provider. Your account data, profile photo, location data,
              and app activity are stored on Supabase&apos;s infrastructure,
              protected by access-control rules that restrict who can read what.
            </li>
            <li>
              <strong>Resend</strong> — used to send email alerts to your
              Guardian(s). Only the alert content described in Section 2 is sent
              through this service.
            </li>
            <li>
              <strong>Google Firebase</strong> — notification services used to
              deliver alert notifications to your device and your
              Guardians&apos; devices.
            </li>
            <li>
              <strong>Google Maps</strong> — when you tap &quot;View Last Known
              Location,&quot; &quot;Nearest Police Station,&quot; or
              &quot;Nearest Hospital,&quot; your device opens Google Maps
              directly with a search or coordinates. We do not send this data to
              Google ourselves — your device does, the same as if you opened
              Google Maps and searched yourself. Google&apos;s own privacy
              policy applies to that interaction.
            </li>
            <li>
              <strong>Expo</strong> — the technology platform SafePath&apos;s
              mobile app is built on, used to deliver app updates.
            </li>
          </ul>
          <p>
            All data is sent between the App and these services over HTTPS, so
            it is encrypted in transit.
          </p>

          <h2>5. Location Data — Extra Detail</h2>
          <p>
            SafePath&apos;s location behavior differs depending on which
            features you use. You can decline location permission entirely; SOS
            alerts will still work, just without a location attached.
          </p>

          <h3>5a. SOS and Journey location</h3>
          <ul>
            <li>
              Your location is captured when you trigger an SOS (including a
              periodic location trail while the SOS is active) and while you are
              on an active Journey.
            </li>
            <li>
              SOS and Journey locations are visible to your linked Guardian(s)
              as part of your alert history.
            </li>
            <li>
              When you tap a &quot;Nearest Police Station&quot; or &quot;Nearest
              Hospital&quot; button, the App only opens Google Maps on your
              device. SafePath does not store that lookup or the location used
              for it.
            </li>
          </ul>

          <h3>5b. Live Location Sharing (optional, runs in the background)</h3>
          <ul>
            <li>Live Location Sharing does nothing until you turn it on.</li>
            <li>
              While it is on, SafePath collects your location in the background
              — even when the app is closed or not in use — and shares it with
              your linked Guardian(s). This requires background location
              permission on your device.
            </li>
            <li>
              A persistent notification is shown on your device for as long as
              Live Location Sharing is active.
            </li>
            <li>You can turn it off at any time.</li>
          </ul>

          <h3>5c. Location History (optional, runs in the background)</h3>
          <ul>
            <li>
              Location History does not record anything until you turn it on.
            </li>
            <li>
              While it is on, SafePath periodically records your location in the
              background — even when the app is closed or not in use. This
              requires background location permission on your device.
            </li>
            <li>
              A persistent notification is shown on your device for as long as
              Location History is active.
            </li>
            <li>
              You choose how long entries are kept: 6 hours, 24 hours, 3 days,
              or 7 days. If you don&apos;t change this, entries are kept for 24
              hours. Entries older than your selected period are automatically
              deleted.
            </li>
            <li>
              Location History is visible only to you and your linked
              Guardian(s) — never to unrelated users, and accessed by us only as
              described in Section 3.
            </li>
            <li>You can turn it off at any time.</li>
          </ul>

          <h3>5d. Guardians sharing their own location</h3>
          <ul>
            <li>
              Guardians can share their own location with their linked family
              using &quot;Share My Location.&quot;
            </li>
            <li>
              It works the same way as Live Location Sharing: only after the
              Guardian turns it on, in the background (even when the app is
              closed or not in use), with a persistent notification while
              active, and it can be turned off at any time.
            </li>
          </ul>

          <h2>6. Minors and Guardian Awareness</h2>
          <p>
            SafePath does not enforce a strict minimum age, since its purpose
            includes protecting students who may be minors. However:
          </p>
          <ul>
            <li>
              We strongly expect and design around every Student user having at
              least one Guardian aware of and linked to their account.
            </li>
            <li>
              Guardians are responsible for understanding they are taking on a
              safety-monitoring role for the Student(s) linked to them, which
              may include visibility into that Student&apos;s live location and
              Location History if the Student has turned those features on.
            </li>
            <li>
              If you are a parent or guardian and believe a minor has created an
              account without your awareness, please contact us using the
              information in Section 10 and we will assist with account review
              or removal.
            </li>
          </ul>

          <h2>7. Data Retention</h2>
          <ul>
            <li>
              We retain your account data and app activity for as long as your
              account is active, so that alert history remains useful to you and
              your Guardian(s).
            </li>
            <li>
              Location History entries are retained for the period you select (6
              hours, 24 hours, 3 days, or 7 days — 24 hours by default) and are
              automatically deleted once that period elapses.
            </li>
            <li>Login rate-limit records are kept for 24 hours.</li>
            <li>
              You can delete your account yourself in the app at any time
              (Settings → Delete account). Your data is deleted immediately —
              see Section 8 and our{' '}
              <Link href={safepathConfig.deleteAccountPath}>
                account deletion page
              </Link>
              .
            </li>
          </ul>

          <h2>8. Account Deletion and Your Rights</h2>
          <p>You can delete your account at any time:</p>
          <ul>
            <li>
              <strong>In the app:</strong> Settings → Delete account. This is
              immediate and permanent.
            </li>
            <li>
              <strong>Without the app:</strong> email{' '}
              <a href={safepathDeletionMailto}>{safepathConfig.supportEmail}</a>{' '}
              from the email address registered to your account, with the
              subject &quot;{safepathConfig.deletionEmailSubject}&quot;. We
              verify the request and delete your account within{' '}
              {safepathConfig.deletionProcessingDays} days.
            </li>
          </ul>
          <p>
            Full instructions are on our{' '}
            <Link href={safepathConfig.deleteAccountPath}>
              account deletion page
            </Link>
            . Deleting your account removes:
          </p>
          <DeletedDataList />
          <p>What is kept:</p>
          <KeptDataList />
          <p>
            You may also request correction of inaccurate information, or a copy
            of the data we hold about you, at any time by contacting us (Section
            10).
          </p>

          <h2>9. Data Security</h2>
          <p>
            We use industry-standard practices to protect your data, including
            encrypted storage, row-level access controls that restrict data
            visibility to only the people who should see it (e.g. only your
            accepted Guardian, never an unrelated user), and HTTPS connections
            between the App and our servers. No system can guarantee absolute
            security, but we take reasonable, ongoing steps to protect your
            information.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            For any question about this policy, or to request access,
            correction, or deletion of your data:
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${safepathConfig.supportEmail}`}>
              {safepathConfig.supportEmail}
            </a>
          </p>

          <h2>11. Changes to This Policy</h2>
          <p>
            If we make material changes to this policy, we will update the
            &quot;Last updated&quot; date above and, where practical, notify
            users within the App.
          </p>
        </div>
      </SectionContainer>
    </main>
  );
}
