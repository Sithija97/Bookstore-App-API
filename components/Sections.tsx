import {
  Bell,
  FileCheck2,
  FolderTree,
  Moon,
  Search,
  ShieldCheck,
  Smartphone,
  WifiOff,
  Languages,
  Timer,
  PenLine,
  ListChecks,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { EmailCapture } from "./EmailCapture";
import {
  NotificationCard,
  OfflineScreen,
  PapersScreen,
  QuizScreen,
  ResultsScreen,
  SubjectScreen,
} from "./phone/Screens";
import { SUBJECT_ICONS } from "./phone/ui";
import { STREAMS, SUBJECTS } from "@/lib/site";

export function SubjectStrip() {
  return (
    <section
      aria-label="Subjects"
      className="border-y border-gray-5 bg-surface"
    >
      <div className="container-page flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-6">
        {SUBJECTS.map((s) => {
          const Icon = SUBJECT_ICONS[s.icon];
          return (
            <span
              key={s.name}
              className="flex items-center gap-2 text-[15px] font-semibold text-gray-11"
            >
              <Icon size={18} className="text-accent-9" strokeWidth={1.75} />
              {s.name}
            </span>
          );
        })}
      </div>
    </section>
  );
}

function Row({
  eyebrow,
  title,
  body,
  bullets,
  visual,
  flip,
  dark,
  id,
}: {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
  visual: ReactNode;
  flip?: boolean;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={dark ? "bg-navy text-white" : "bg-surface"}>
      <div
        className={`container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24`}
      >
        <div className={flip ? "lg:order-2" : ""}>
          <span
            className={`eyebrow ${dark ? "!bg-white/10 !text-blue-300" : ""}`}
          >
            {eyebrow}
          </span>
          <h2
            className={`mt-4 text-3xl font-bold sm:text-[42px] sm:leading-[1.1] ${dark ? "!text-white" : ""}`}
          >
            {title}
          </h2>
          <p
            className={`mt-4 max-w-lg text-lg ${dark ? "text-slate-300" : "text-gray-11"}`}
          >
            {body}
          </p>
          {bullets ? (
            <ul className="mt-6 space-y-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className={`flex gap-3 text-[16px] ${dark ? "text-slate-200" : "text-gray-12"}`}
                >
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dark ? "bg-accent-9" : "bg-accent-3 text-accent-11"}`}
                    aria-hidden
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={`flex justify-center ${flip ? "lg:order-1" : ""}`}>
          {visual}
        </div>
      </div>
    </section>
  );
}

export function FeatureRows() {
  return (
    <div id="features">
      <Row
        eyebrow="Your tutors’ papers"
        title="Papers your own tutors checked."
        body="No scraped files and no guesswork. Everything in AuraLab is uploaded by your tutors, and you’re told when a paper is replaced."
        bullets={[
          "Past papers, model papers, notes and marking schemes in one place",
          "“Update available” when a tutor replaces a paper",
          "Sinhala, Tamil and English medium papers side by side",
        ]}
        visual={
          <div className="flex items-start gap-4">
            <PapersScreen scale={0.85} />
          </div>
        }
      />
      <div className="bg-gray-2">
        <Row
          flip
          eyebrow="Organised like the exam"
          title="Find any paper in seconds."
          body="Subject, then paper type, then year. Open folders like you would on a computer, or switch to one searchable list."
          bullets={[
            "Folder view and list view, your choice is remembered",
            "Search by title or year, inside a subject or across all of them",
            "Provincial papers gathered in one place",
          ]}
          visual={<SubjectScreen scale={0.85} />}
        />
      </div>
      <Row
        dark
        eyebrow="Offline-ready"
        title="Save once. Study anywhere."
        body="Save papers while you’re on Wi-Fi and open them on the bus, at the tuition class or during a power cut."
        bullets={[
          "Saved papers open without internet for 30 days after your last sync",
          "Downloads stay private inside the app",
          "Light on data: save only what you need",
        ]}
        visual={<OfflineScreen scale={0.85} />}
      />
      <Row
        flip
        eyebrow="Practice"
        title="Quiz yourself. Get your grade."
        body="Answer one question at a time, jump around with the question grid and see your score with the A/L grade band and an explanation for every answer."
        bullets={[
          "Instant score, with correct, incorrect and skipped counts",
          "Review every answer with the explanation",
          "Starting with Combined Maths, more subjects on the way",
        ]}
        visual={
          <div className="flex items-start gap-4">
            <QuizScreen scale={0.78} />
            <div className="mt-12 hidden sm:block">
              <ResultsScreen scale={0.78} />
            </div>
          </div>
        }
      />
      <div className="bg-gray-2">
        <Row
          eyebrow="Stay current"
          title="Know the moment a new paper lands."
          body="Turn on alerts once. When your tutor publishes a paper for your subject, a notice appears on your phone, and a tap opens it."
          bullets={[
            "Only for the subjects in your stream",
            "Batched, so you never get a flood of notices",
            "Turn off any time in Profile",
          ]}
          visual={
            <div className="w-full max-w-sm">
              <NotificationCard />
              <div className="ml-6 mt-4">
                <NotificationCard
                  title="Paper updated · Physics"
                  body="2025 Physics Paper I has a new version."
                  time="2h ago"
                />
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}

export function Streams() {
  return (
    <section className="bg-surface py-16 lg:py-24" aria-labelledby="streams-h">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="streams-h"
            className="text-3xl font-bold sm:text-[42px] sm:leading-[1.1]"
          >
            Only your stream. Nothing else.
          </h2>
          <p className="mt-4 text-lg text-gray-11">
            Tell us your stream when you join and the app shows just your
            subjects.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STREAMS.map((s) => (
            <div
              key={s.id}
              className={`rounded-xl border p-5 ${s.live ? "border-gray-6" : "border-dashed border-gray-6 bg-gray-2"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{s.name}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.live ? "bg-green-3 text-green-11" : "bg-gray-3 text-gray-11"}`}
                >
                  {s.live ? "Available" : "Coming soon"}
                </span>
              </div>
              <p className="mt-2 text-[15px] text-gray-11">{s.subjects}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const MORE = [
  { i: WifiOff, t: "Works offline", d: "Open saved papers with no signal." },
  { i: Search, t: "Fast search", d: "Find a paper by title or year." },
  { i: FolderTree, t: "Folders", d: "Past, model, notes, marking schemes." },
  { i: Moon, t: "Light and dark", d: "Easy on the eyes at night." },
  { i: Bell, t: "New-paper alerts", d: "Never miss a tutor upload." },
  { i: ShieldCheck, t: "No ads", d: "Nothing to distract you." },
  {
    i: Timer,
    t: "Exam timer",
    d: "Time yourself on a full paper.",
    soon: true,
  },
  {
    i: PenLine,
    t: "Mark your paper",
    d: "Track your marks over time.",
    soon: true,
  },
  // {
  //   i: Languages,
  //   t: "Sinhala and Tamil",
  //   d: "Use the app in your language.",
  //   soon: true,
  // },
  {
    i: ListChecks,
    t: "Unit-wise practice",
    d: "Drill the units you’re weak in.",
    soon: true,
  },
  // {
  //   i: FileCheck2,
  //   t: "Worked solutions",
  //   d: "Step-by-step from your tutors.",
  //   soon: true,
  // },
  // { i: Smartphone, t: "iPhone app", d: "After Android.", soon: true },
];

export function MoreFeatures() {
  return (
    <section className="bg-gray-2 py-16 lg:py-24" aria-labelledby="more-h">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="more-h"
            className="text-3xl font-bold sm:text-[42px] sm:leading-[1.1]"
          >
            Built for how you study.
          </h2>
          <p className="mt-4 text-lg text-gray-11">
            And we’re adding more every term.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE.map(({ i: Icon, t, d, soon }) => (
            <li
              key={t}
              className="flex gap-4 rounded-xl border border-gray-6 bg-surface p-5"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${soon ? "bg-gray-3 text-gray-11" : "bg-accent-3 text-accent-11"}`}
              >
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  {t}
                  {soon ? (
                    <span className="rounded-full bg-amber-3 px-2 py-0.5 text-[11px] font-semibold text-amber-11">
                      Soon
                    </span>
                  ) : null}
                </p>
                <p className="mt-0.5 text-[15px] text-gray-11">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  {
    t: "Pick a plan",
    d: "Tell us your name, Google email, A/L year and stream. Choose Free, Standard or Premium.",
  },
  {
    t: "Pay by bank transfer",
    d: "Transfer the plan price and take a photo of the receipt. Free plan? Skip this step.",
  },
  {
    t: "Send the receipt on WhatsApp",
    d: "One tap opens WhatsApp with your details filled in. Just attach the receipt.",
  },
  {
    t: "Sign in with Google",
    d: "We switch your plan on. Open the app, sign in with the same Google account and start studying.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-surface py-16 lg:py-24" aria-labelledby="how-h">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-h"
            className="text-3xl font-bold sm:text-[42px] sm:leading-[1.1]"
          >
            Join in four easy steps.
          </h2>
          <p className="mt-4 text-lg text-gray-11">
            No cards and no long forms. Online card payments are coming soon.
          </p>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-xl border border-gray-6 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-9 font-heading text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-[15px] text-gray-11">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-navy py-20 text-center text-white">
      <div className="container-page flex flex-col items-center">
        <Image
          src="/brand/logo.png"
          alt=""
          width={56}
          height={56}
          className="rounded-2xl"
        />
        <h2 className="mt-6 max-w-2xl text-3xl font-bold !text-white sm:text-5xl sm:leading-[1.1]">
          Your A/L papers are waiting.
        </h2>
        <p className="mt-4 max-w-lg text-lg text-slate-300">
          Join today and start with the Free plan. Upgrade whenever you’re
          ready.
        </p>
        <div className="mt-8 flex w-full justify-center">
          <EmailCapture id="cta-email" dark />
        </div>
      </div>
    </section>
  );
}
