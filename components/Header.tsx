import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-5 bg-surface/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
          <Image src="/brand/logo.png" alt="" width={36} height={36} className="rounded-[10px]" priority />
          <span className="font-heading text-xl font-bold">{SITE.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <a href="/#features" className="hidden rounded-full px-4 py-2 text-[15px] font-medium text-gray-11 hover:bg-gray-3 sm:block">Features</a>
          <a href="/#plans" className="hidden rounded-full px-4 py-2 text-[15px] font-medium text-gray-11 hover:bg-gray-3 sm:block">Plans</a>
          <a href="/#faq" className="hidden rounded-full px-4 py-2 text-[15px] font-medium text-gray-11 hover:bg-gray-3 sm:block">FAQ</a>
          <ThemeToggle />
          <Link href="/join" className="btn-solid h-10 px-5">Join</Link>
        </nav>
      </div>
    </header>
  );
}
