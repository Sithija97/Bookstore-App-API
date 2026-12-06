import type { LucideIcon } from 'lucide-react';
import {
  Briefcase, Calculator, ChevronLeft, Dna, Download, FileText, FlaskConical, FolderClosed, Home, Search,
  Sigma, TrendingUp, User, Zap,
} from 'lucide-react';
import type { ReactNode } from 'react';

export const SUBJECT_ICONS: Record<string, LucideIcon> = {
  functions: Sigma, bolt: Zap, science: FlaskConical, dna: Dna, business: Briefcase, calc: Calculator, trend: TrendingUp,
};

export function StatusBar() {
  return (
    <div className="flex h-9 shrink-0 items-end justify-between px-6 pb-1 text-[11px] font-semibold text-gray-12">
      <span>9:41</span>
      <span className="flex items-center gap-1 text-[10px]">
        <span className="inline-block h-2 w-3 rounded-[2px] bg-gray-12" />
        <span className="inline-block h-2 w-4 rounded-[2px] border border-gray-12" />
      </span>
    </div>
  );
}

export function IconTile({ icon: Icon, tone = 'neutral', size = 40 }: { icon: LucideIcon; tone?: 'neutral' | 'accent' | 'surface'; size?: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center rounded-md ${tone === 'accent' ? 'bg-accent-3 text-accent-11' : tone === 'surface' ? 'bg-surface text-accent-11' : 'bg-gray-3 text-gray-11'}`}
    >
      <Icon size={size * 0.5} strokeWidth={1.75} />
    </span>
  );
}

export function TabBar({ active }: { active: 'Home' | 'Search' | 'Downloads' | 'Profile' }) {
  const tabs = [
    { n: 'Home', i: Home }, { n: 'Search', i: Search }, { n: 'Downloads', i: Download }, { n: 'Profile', i: User },
  ] as const;
  return (
    <div className="mx-4 mb-3 mt-auto flex h-14 shrink-0 items-center justify-around rounded-full border border-gray-6 bg-surface">
      {tabs.map(({ n, i: Icon }) => (
        <span key={n} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${n === active ? 'text-accent-11' : 'text-gray-9'}`}>
          <Icon size={20} strokeWidth={n === active ? 2.25 : 1.75} />
          {n}
        </span>
      ))}
    </div>
  );
}

export function Badge({ tone, children }: { tone: 'green' | 'amber' | 'accent' | 'gray'; children: ReactNode }) {
  const t = { green: 'bg-green-3 text-green-11', amber: 'bg-amber-3 text-amber-11', accent: 'bg-accent-3 text-accent-11', gray: 'bg-gray-3 text-gray-11' }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${t}`}>{children}</span>;
}

export function FileRow({ title, meta, right }: { title: string; meta: string; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-t border-gray-5 py-2.5 first:border-t-0">
      <IconTile icon={FileText} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold text-gray-12">{title}</p>
        <p className="text-[11px] text-gray-11">{meta}</p>
      </div>
      {right}
    </div>
  );
}

export function Header({ title, back }: { title: string; back?: boolean }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2 px-4">
      {back ? <ChevronLeft size={22} className="text-gray-12" /> : null}
      <span className="font-heading text-[17px] font-bold text-gray-12">{title}</span>
    </div>
  );
}

export { FolderClosed };
