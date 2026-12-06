import { Bell, Check, CheckCircle2, ChevronRight, Clock, ListChecks, Search, WifiOff, Trophy } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';
import { Badge, FileRow, FolderClosed, Header, IconTile, StatusBar, SUBJECT_ICONS, TabBar } from './ui';

type P = { scale?: number };

/** Home: subjects, then the newest papers. Mirrors src/app/(app)/(tabs)/(home)/index.tsx and the sample data in src/mocks/db.ts. */
export function HomeScreen({ scale }: P) {
  const subjects = [
    ['Combined Maths', 'functions', '84 files · 5 new'],
    ['Physics', 'bolt', '3 files'],
    ['Chemistry', 'science', '5 files'],
    ['Biology', 'dna', '5 files'],
  ] as const;
  return (
    <PhoneFrame scale={scale} label="AuraLab home screen showing subjects and new papers">
      <StatusBar />
      <Header title="Your subjects" />
      <div className="flex-1 overflow-hidden px-4">
        <div className="grid grid-cols-2 gap-2.5">
          {subjects.map(([n, ic, meta], i) => (
            <div key={n} className={`rounded-xl border p-3 ${i === 0 ? 'border-accent-9 bg-accent-3' : 'border-gray-6 bg-surface'}`}>
              <IconTile icon={SUBJECT_ICONS[ic]} tone={i === 0 ? 'surface' : 'neutral'} size={36} />
              <p className="mt-2.5 text-[13px] font-semibold text-gray-12">{n}</p>
              <p className="text-[11px] text-gray-11">{meta}</p>
            </div>
          ))}
        </div>
        <p className="mb-1 mt-5 font-heading text-[15px] font-bold">New from your tutors</p>
        <FileRow title="2025 A/L Paper I" meta="Combined Maths · 2.1 MB" right={<Badge tone="accent">New</Badge>} />
        <FileRow title="2025 A/L Paper II" meta="Combined Maths · 1.8 MB" right={<Badge tone="accent">New</Badge>} />
        <FileRow title="2025 Marking scheme" meta="Combined Maths · 0.9 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
        <FileRow title="Model paper 12" meta="Combined Maths · 1.6 MB" />
      </div>
      <TabBar active="Home" />
    </PhoneFrame>
  );
}

/** Subject screen: search, folder tiles, the MCQ card (ADR 0017). */
export function SubjectScreen({ scale }: P) {
  const folders = [['Past papers', 49], ['Model papers', 12], ['Notes', 11], ['Marking schemes', 16]] as const;
  return (
    <PhoneFrame scale={scale} label="Combined Maths subject screen with folders and an MCQ quiz card">
      <StatusBar />
      <Header title="Combined Maths" back />
      <div className="flex-1 overflow-hidden px-4">
        <div className="flex h-11 items-center gap-2 rounded-full border border-gray-6 bg-gray-2 px-4 text-[13px] text-gray-9">
          <Search size={17} /> Search Combined Maths
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {folders.map(([n, c]) => (
            <div key={n} className="rounded-lg border border-gray-6 p-3">
              <IconTile icon={FolderClosed} tone="accent" size={36} />
              <p className="mt-2.5 text-[13px] font-semibold">{n}</p>
              <p className="text-[11px] text-gray-11">{c} files</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-gray-6 p-3">
          <IconTile icon={ListChecks} tone="accent" />
          <div className="flex-1">
            <p className="text-[13px] font-bold">MCQ Quizzes</p>
            <p className="text-[11px] text-gray-11">30 questions · Instant score</p>
          </div>
          <span className="rounded-full bg-accent-3 px-3 py-1.5 text-[11px] font-semibold text-accent-11">Start →</span>
        </div>
        <p className="mb-1 mt-5 font-heading text-[15px] font-bold">Recently added</p>
        <FileRow title="Model paper 12" meta="2025 · 12 pages · 1.6 MB" />
        <FileRow title="Formula sheet" meta="2 pages · 0.4 MB" />
      </div>
      <TabBar active="Home" />
    </PhoneFrame>
  );
}

/** Paper list with saved / update badges (offline rule: saved papers show a green tick). */
export function PapersScreen({ scale }: P) {
  return (
    <PhoneFrame scale={scale} label="Past papers list with saved and update-available badges">
      <StatusBar />
      <Header title="2025" back />
      <div className="flex-1 overflow-hidden px-4">
        <div className="mb-3 flex gap-2">
          <span className="rounded-full bg-gray-12 px-3 py-1.5 text-[11px] font-semibold text-gray-1">Folders</span>
          <span className="rounded-full bg-gray-3 px-3 py-1.5 text-[11px] font-semibold text-gray-11">List</span>
        </div>
        <FileRow title="2025 A/L Paper I" meta="18 pages · 2.1 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
        <FileRow title="2025 A/L Paper II" meta="14 pages · 1.8 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
        <FileRow title="2025 A/L Paper I (Sinhala)" meta="18 pages · 2.4 MB" right={<Badge tone="amber">Update</Badge>} />
        <FileRow title="2025 A/L Paper I (Tamil)" meta="18 pages · 2.3 MB" />
        <FileRow title="2025 Marking scheme" meta="9 pages · 0.9 MB" />
        <FileRow title="2024 A/L Paper I" meta="18 pages · 2.0 MB" />
        <FileRow title="2024 A/L Paper II" meta="16 pages · 1.9 MB" />
      </div>
      <TabBar active="Home" />
    </PhoneFrame>
  );
}

/** Downloads, offline: amber banner, storage, saved papers by subject. */
export function OfflineScreen({ scale }: P) {
  return (
    <PhoneFrame scale={scale} label="Downloads screen working with no internet connection">
      <StatusBar />
      <Header title="Downloads" />
      <div className="flex-1 overflow-hidden px-4">
        <div className="flex items-center gap-2 rounded-lg bg-amber-3 px-3 py-2.5 text-[12px] font-medium text-amber-11">
          <WifiOff size={16} /> You’re offline. Saved papers still open.
        </div>
        <div className="mt-3 rounded-xl bg-accent-3 p-3.5">
          <p className="text-[11px] font-medium text-accent-11">Offline access</p>
          <p className="font-heading text-[22px] font-bold text-accent-12">29 days left</p>
          <div className="mt-2 h-1.5 rounded-full bg-accent-6"><div className="h-full w-[96%] rounded-full bg-accent-9" /></div>
          <p className="mt-2 text-[11px] text-accent-11">12 papers · 24.6 MB</p>
        </div>
        <p className="mb-1 mt-4 font-heading text-[15px] font-bold">Combined Maths</p>
        <FileRow title="2025 A/L Paper I" meta="2.1 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
        <FileRow title="2025 A/L Paper II" meta="1.8 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
        <FileRow title="Formula sheet" meta="0.4 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
        <p className="mb-1 mt-4 font-heading text-[15px] font-bold">Physics</p>
        <FileRow title="2025 Physics Paper I" meta="2.6 MB" right={<Badge tone="green"><Check size={10} />Saved</Badge>} />
      </div>
      <TabBar active="Downloads" />
    </PhoneFrame>
  );
}

/** One question of the MCQ quiz (ADR 0017): header pill, progress, radio answers, Previous / Next. */
export function QuizScreen({ scale }: P) {
  const answers = ['−1', '1', '7', '−7'];
  return (
    <PhoneFrame scale={scale} label="MCQ quiz question with four answer options">
      <StatusBar />
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-gray-6 px-4">
        <div>
          <p className="text-[14px] font-bold">Combined Maths</p>
          <p className="text-[10px] text-gray-11">Functions · Practice quiz</p>
        </div>
        <span className="rounded-full bg-accent-3 px-3 py-1.5 text-[11px] font-semibold text-accent-11">4 / 30</span>
      </div>
      <div className="h-1 bg-gray-5"><div className="h-full w-[14%] bg-accent-9" /></div>
      <div className="flex-1 px-4 pt-3">
        <div className="mb-3 flex items-center justify-between">
          <Badge tone="gray">Functions</Badge>
          <span className="flex items-center gap-1 text-[11px] font-medium text-gray-11"><Clock size={12} />12:41</span>
        </div>
        <div className="rounded-lg border border-gray-6 p-3.5">
          <p className="text-[14px] font-semibold leading-snug">If f(x) = 2x + 3, what is the value of f(−2)?</p>
        </div>
        <div className="mt-3 space-y-2">
          {answers.map((a, i) => (
            <div key={a} className={`flex items-center gap-3 rounded-lg border px-3 py-3 text-[13px] ${i === 0 ? 'border-accent-9 bg-accent-3 font-semibold text-accent-11' : 'border-gray-6'}`}>
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${i === 0 ? 'bg-accent-9 text-white' : 'bg-gray-3 text-gray-11'}`}>{'ABCD'[i]}</span>
              {a}
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-2 border-t border-gray-6 p-3">
        <span className="flex h-11 flex-1 items-center justify-center rounded-md border border-gray-6 text-[13px] font-semibold">Previous</span>
        <span className="flex h-11 flex-[1.4] items-center justify-center rounded-md bg-accent-9 text-[13px] font-semibold text-white">Next question</span>
      </div>
    </PhoneFrame>
  );
}

/** Quiz results card (score, grade) */
export function ResultsScreen({ scale }: P) {
  return (
    <PhoneFrame scale={scale} label="Quiz results with score and A/L grade">
      <StatusBar />
      <Header title="Your result" />
      <div className="flex-1 px-4">
        <div className="rounded-xl bg-accent-3 p-4 text-center">
          <Trophy className="mx-auto text-accent-11" size={28} />
          <p className="mt-1 font-heading text-[36px] font-bold leading-tight text-accent-12">24 / 30</p>
          <p className="text-[12px] font-medium text-accent-11">80% · Grade A</p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[['Correct', '24', 'green'], ['Incorrect', '5', 'red'], ['Skipped', '1', 'gray']].map(([l, n, t]) => (
            <div key={l} className="rounded-lg border border-gray-6 py-2.5">
              <p className={`font-heading text-[20px] font-bold ${t === 'green' ? 'text-green-11' : t === 'red' ? 'text-red-9' : 'text-gray-11'}`}>{n}</p>
              <p className="text-[10px] text-gray-11">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-gray-6 p-3">
          <div className="mb-1.5 flex items-center justify-between"><Badge tone="green"><CheckCircle2 size={10} />Correct</Badge><span className="text-[10px] text-gray-9">Q1</span></div>
          <p className="text-[12px] font-semibold">The roots of x² − 5x + 6 = 0 are…</p>
          <p className="mt-1.5 rounded-md bg-gray-2 p-2 text-[11px] text-gray-11">Factorise: (x − 2)(x − 3) = 0, so x = 2 or 3.</p>
        </div>
      </div>
      <TabBar active="Home" />
    </PhoneFrame>
  );
}

/** A new-paper push notification, in the app's own wording (docs/notifications.md). */
export function NotificationCard({ title = 'New paper · Combined Maths', body = '2025 A/L Paper I · Past papers', time = 'now' }: { title?: string; body?: string; time?: string }) {
  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-gray-6 bg-surface p-4 shadow-[0_20px_40px_-20px_rgba(15,23,42,0.3)]">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-9 text-white"><Bell size={18} /></span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-gray-9">AuraLab · {time}</p>
          <p className="text-[14px] font-semibold text-gray-12">{title}</p>
          <p className="text-[13px] text-gray-11">{body}</p>
        </div>
        <ChevronRight size={16} className="text-gray-9" />
      </div>
    </div>
  );
}
