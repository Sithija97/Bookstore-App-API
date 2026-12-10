import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, List } from '@/components/Legal';
import { LEGAL_UPDATED, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: `The rules for using ${SITE.name}: accounts, plans and payments, and how you may use the papers.`,
  alternates: { canonical: '/terms' },
};

// Draft written from how the app works today. Confirm the refund rule (the 'refunds' section) and have
// the whole page checked against the app's real behaviour. Bump LEGAL_UPDATED in lib/site.ts on any edit.
const UPDATED = LEGAL_UPDATED;

const mail = <a href={`mailto:${SITE.supportEmail}`} className="text-accent-11 underline">{SITE.supportEmail}</a>;

export default function Page() {
  return (
    <LegalPage
      title="Terms of use"
      updated={UPDATED}
      intro={
        <>
          <p>These terms are the agreement between you and {SITE.name} when you use our website and app. We have tried to keep them short and plain. By creating an account or using {SITE.name}, you agree to them.</p>
          <p>If you are under 18, please read these terms with a parent or guardian, and make sure they agree before you join or pay.</p>
        </>
      }
      sections={[
        {
          id: 'service',
          title: `What ${SITE.name} is`,
          body: (
            <>
              <p>{SITE.name} is a study app for A/L students in Sri Lanka. Tutors upload past papers, model papers, marking schemes, notes and practice questions, and you can read them, save them for offline use and practise with them.</p>
              <p>Features marked “Soon” are planned but not ready yet. We share them so you know what is coming, but we cannot promise a date, and plan prices do not include them until they launch.</p>
            </>
          ),
        },
        {
          id: 'account',
          title: 'Your account',
          body: (
            <List>
              <li>You sign in with a Google account. Use the same Google email you gave us when you joined, because your plan is linked to it.</li>
              <li>An account is for one student only. Do not share your account or let others use your plan. We may suspend accounts that are shared.</li>
              <li>Give us correct details, and keep your Google account secure. You are responsible for what happens on your account.</li>
            </List>
          ),
        },
        {
          id: 'plans',
          title: 'Plans and payment',
          body: (
            <>
              <List>
                <li>The Free plan costs nothing. Paid plans are charged per month, at the prices shown on our <Link href="/#plans" className="text-accent-11 underline">plans section</Link>.</li>
                <li>For now, you pay by bank transfer and send the receipt to us on WhatsApp. {SITE.activationNote}</li>
                <li>Plans do not renew automatically. To keep your plan, pay again before the month ends. If you do not, your account goes back to the Free plan.</li>
                <li>Launch prices are for a limited number of students, and are shown as such. A launch price applies to the months you pay for at that price. We will tell you before the price of your plan changes.</li>
                <li>We never charge your phone bill, and there are no hidden charges.</li>
              </List>
            </>
          ),
        },
        {
          id: 'refunds',
          title: 'Refunds',
          body: (
            <>
              <p>If we cannot switch your plan on after you pay, for example because a subject you need is not available yet, we will give you a full refund.</p>
              <p>Once your plan is switched on, we do not normally refund the month you paid for, because the papers are available to you straight away. If something went wrong, such as paying twice, contact us within 7 days and we will put it right.</p>
            </>
          ),
        },
        {
          id: 'content',
          title: 'Papers, notes and copyright',
          body: (
            <>
              <p>Papers, notes and other material in {SITE.name} belong to the tutors who made them, to the Department of Examinations, or to us. You may use them for your own study only. You may not:</p>
              <List>
                <li>share, sell, upload or post them anywhere else, including WhatsApp groups and social media;</li>
                <li>copy, screenshot or print them to give to others;</li>
                <li>try to download them in bulk, or get around the app’s offline limits.</li>
              </List>
              <p>If you think something in {SITE.name} breaks your copyright, email {mail} and we will look into it quickly.</p>
            </>
          ),
        },
        {
          id: 'use',
          title: `Using ${SITE.name} fairly`,
          body: (
            <>
              <p>Please do not misuse the service. That includes trying to break into accounts or systems, interfering with how the app works, or using {SITE.name} for anything illegal.</p>
              <p>If you break these terms, we may suspend or close your account. Where it is fair to do so, we will warn you first. If we close a paid account because of serious misuse, we do not refund the remaining time.</p>
            </>
          ),
        },
        {
          id: 'availability',
          title: 'Availability and accuracy',
          body: (
            <>
              <p>We work hard to keep {SITE.name} running and the papers correct, but we cannot promise the service will always be available or free of mistakes. Marking schemes, answers and explanations are study aids. Always check with your tutor if something looks wrong.</p>
              <p>Saved papers open offline for 30 days after your last sync. After that, connect to the internet to keep opening them.</p>
            </>
          ),
        },
        {
          id: 'liability',
          title: 'Our responsibility to you',
          body: <p>{SITE.name} helps you study, but your exam results depend on many things we do not control, so we cannot guarantee any result. As far as the law allows, we are not responsible for indirect losses. If we are responsible for a loss, the most we will pay is what you paid us in the last three months. Nothing in these terms takes away rights you have under Sri Lankan consumer law.</p>,
        },
        {
          id: 'ending',
          title: 'Closing your account',
          body: <p>You can stop using {SITE.name} at any time, and ask us to delete your account by emailing {mail}. Our <Link href="/privacy" className="text-accent-11 underline">privacy policy</Link> explains what happens to your information.</p>,
        },
        {
          id: 'changes',
          title: 'Changes to these terms',
          body: <p>We may update these terms as {SITE.name} grows, for example when card payments arrive. We will update the date at the top of this page, and tell you in the app or by message before an important change takes effect.</p>,
        },
        {
          id: 'law',
          title: 'Law and contact',
          body: <p>These terms are governed by the laws of Sri Lanka. If you have a problem, please talk to us first at {mail} or on WhatsApp. We will try to sort it out quickly and fairly.</p>,
        },
      ]}
    />
  );
}
