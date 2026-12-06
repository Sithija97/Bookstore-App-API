import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-gray-5 bg-gray-2">
      <div className="container-page flex flex-col gap-8 py-12 sm:flex-row sm:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <Image src="/brand/logo.png" alt="" width={32} height={32} className="rounded-[9px]" />
            <span className="font-heading text-lg font-bold">{SITE.name}</span>
          </div>
          <p className="mt-3 text-[15px] text-gray-11">Past papers, model papers and notes from your tutors, in one calm, offline-ready place.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-[15px] text-gray-11">
          <a href="/#features" className="hover:text-gray-12">Features</a>
          <Link href="/join" className="hover:text-gray-12">Join</Link>
          <a href="/#plans" className="hover:text-gray-12">Plans</a>
          <a href={`mailto:${SITE.supportEmail}`} className="hover:text-gray-12">Contact</a>
          <a href="/#faq" className="hover:text-gray-12">FAQ</a>
          <Link href="/privacy" className="hover:text-gray-12">Privacy</Link>
          <span />
          <Link href="/terms" className="hover:text-gray-12">Terms</Link>
        </nav>
      </div>
      <div className="border-t border-gray-5 py-5 text-center text-[13px] text-gray-11">© {new Date().getFullYear()} {SITE.name}. Made for Sri Lankan A/L students.</div>
    </footer>
  );
}
