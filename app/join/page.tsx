import type { Metadata } from 'next';
import { JoinFlow } from '@/components/JoinFlow';

export const metadata: Metadata = {
  title: 'Join AuraLab',
  description: 'Choose your plan, tell us your A/L year and stream, and start studying with AuraLab.',
  alternates: { canonical: '/join' },
};

export default async function JoinPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';
  return <JoinFlow initialEmail={one(sp.email)} initialPlan={one(sp.plan)} />;
}
