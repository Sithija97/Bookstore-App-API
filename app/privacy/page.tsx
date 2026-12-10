import type { Metadata } from 'next';
import { LegalPage, List } from '@/components/Legal';
import { LEGAL_UPDATED, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: `How ${SITE.name} collects, uses and protects your personal information.`,
  alternates: { canonical: '/privacy' },
};

// Draft written from what the site and app do today. Check each claim below (30-day deletion, 14-day
// replies, tutor visibility, notification token, sign-up storage) against the real app, and update it
// whenever you add a new service (analytics, card payments, crash reporting, a new database).
// Bump LEGAL_UPDATED in lib/site.ts on any edit.
const UPDATED = LEGAL_UPDATED;

const mail = <a href={`mailto:${SITE.supportEmail}`} className="text-accent-11 underline">{SITE.supportEmail}</a>;

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      updated={UPDATED}
      intro={
        <>
          <p>{SITE.name} helps A/L students in Sri Lanka study with papers and notes from their tutors. To do that we need a small amount of information about you. This policy explains what we collect, why, who sees it and the choices you have.</p>
          <p>We aim to follow Sri Lanka’s Personal Data Protection Act, No. 9 of 2022. If anything here is unclear, email us at {mail}.</p>
        </>
      }
      sections={[
        {
          id: 'collect',
          title: 'What we collect',
          body: (
            <>
              <p><strong>When you join on this website</strong>, you give us:</p>
              <List>
                <li>your name</li>
                <li>your Google account email</li>
                <li>your WhatsApp number</li>
                <li>your A/L exam year and stream</li>
                <li>the plan you chose and the type of phone you use</li>
              </List>
              <p><strong>When you pay</strong>, you send us a bank transfer receipt on WhatsApp. It shows your name, the amount, the date and the bank details on the receipt. We never see or store card numbers or your banking passwords.</p>
              <p><strong>When you use the app</strong>, you sign in with Google. We receive your name, email address and profile picture from Google, but never your Google password. The app also keeps a record of your plan, your subjects and the papers you open, so it can show your subjects and unlock what your plan includes. If you turn on alerts, we store a notification token so we can send you new-paper notices.</p>
              <p><strong>When you contact us</strong>, we keep the messages you send by WhatsApp or email so we can help you.</p>
              <p>We do not use advertising trackers, and we do not show ads.</p>
            </>
          ),
        },
        {
          id: 'use',
          title: 'How we use it',
          body: (
            <List>
              <li>To create your account and give you the subjects for your stream.</li>
              <li>To match your payment receipt to your account and switch your plan on.</li>
              <li>To send you new-paper alerts, if you turned them on.</li>
              <li>To answer your questions and tell you about important changes to your account or plan.</li>
              <li>To keep the service secure and stop misuse, such as account sharing or copying papers.</li>
              <li>To improve the app, for example by learning which subjects and papers are used most.</li>
            </List>
          ),
        },
        {
          id: 'share',
          title: 'Who we share it with',
          body: (
            <>
              <p>We do not sell your information, and we do not share it with advertisers. We only share it with services that help us run {SITE.name}:</p>
              <List>
                <li><strong>Google</strong>, for signing in and for the tools we use to store sign-ups.</li>
                <li><strong>WhatsApp (Meta)</strong>, when you message us or send a receipt.</li>
                <li><strong>Our hosting providers</strong>, which run this website and store app data on our behalf.</li>
                <li><strong>Your tutors</strong>, who may see your name and progress for the classes they teach, where the app offers that.</li>
              </List>
              <p>Some of these services store data outside Sri Lanka. We only use providers with strong security practices. We will also share information if the law requires it.</p>
            </>
          ),
        },
        {
          id: 'keep',
          title: 'How long we keep it',
          body: (
            <>
              <p>We keep your account information while your account is open. If you ask us to delete your account, we delete your personal information within 30 days, except payment records, which we may need to keep longer for accounting and legal reasons.</p>
              <p>Papers you save for offline use stay on your phone. They are removed when you sign out, and they stop opening 30 days after your last sync.</p>
            </>
          ),
        },
        {
          id: 'security',
          title: 'Keeping it safe',
          body: <p>We use secure connections (HTTPS), limit who on our team can see your information, and rely on Google sign-in so we never handle your password. No system is perfectly secure, so if we ever learn of a breach that affects you, we will tell you and explain what we are doing about it.</p>,
        },
        {
          id: 'students',
          title: 'Students under 18',
          body: <p>Many A/L students are under 18. If you are under 18, please make sure a parent or guardian knows you are joining {SITE.name} and agrees to it, especially before you pay for a plan. A parent or guardian can contact us at any time to see, correct or delete a student’s information.</p>,
        },
        {
          id: 'rights',
          title: 'Your choices and rights',
          body: (
            <>
              <p>You can ask us to:</p>
              <List>
                <li>tell you what information we hold about you and give you a copy;</li>
                <li>correct anything that is wrong;</li>
                <li>delete your account and information;</li>
                <li>stop sending you alerts or messages. You can also turn alerts off in the app’s Profile screen.</li>
              </List>
              <p>Email {mail} or message us on WhatsApp. We will reply within 14 days. If you are not happy with our answer, you can complain to the Data Protection Authority of Sri Lanka.</p>
            </>
          ),
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: <p>If we change this policy, we will update the date at the top of this page. If the change is important, we will also tell you in the app or by message before it takes effect.</p>,
        },
        {
          id: 'contact',
          title: 'Contact us',
          body: <p>Questions about your privacy? Email {mail}.</p>,
        },
      ]}
    />
  );
}
