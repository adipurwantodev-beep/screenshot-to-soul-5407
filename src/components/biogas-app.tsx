import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  Factory,
  Flame,
  Home,
  Layers3,
  Leaf,
  Lightbulb,
  ListChecks,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShieldAlert,
  Sprout,
  Trash2,
  X,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  chapters,
  componentLessons,
  dailyFacts,
  estimateDailyBiogas,
  feedstocks,
  getDailyFact,
  getFeedstock,
  glossary,
  quizQuestions,
  safetyQuiz,
  systemTypes,
  type QuizQuestion,
  type YieldScenario,
} from "@/lib/biogas-data";
import { useAppStore, type WasteBreakdown } from "@/lib/biogas-store";
import { BiogasIllustration, CompositionBars, DigestionDiagram, SystemDiagram } from "@/components/biogas-illustration";
import { registerAppServiceWorker } from "@/lib/pwa-registration";

type Section = "home" | "learn" | "calculate" | "explore" | "safety" | "settings";
type ExploreTab = "process" | "components" | "systems" | "glossary";
type CalculatorTab = "production" | "mixed";
type WasteEntry = { id: string; feedstockId: string; kilograms: string; note: string };
type QuizState = { id: string; label: string; questions: QuizQuestion[] };

const navigation: { id: Section; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "learn", label: "Learn", icon: BookOpen },
  { id: "calculate", label: "Calculate", icon: BarChart3 },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "safety", label: "Safety", icon: ShieldAlert },
];

const sectionTitles: Record<Section, { title: string; subtitle: string }> = {
  home: { title: "Your learning space", subtitle: "Small steps toward understanding renewable gas." },
  learn: { title: "Learn", subtitle: "Build a clear foundation, one topic at a time." },
  calculate: { title: "Explore the numbers", subtitle: "Use illustrative estimates to compare ideas." },
  explore: { title: "Explore a biogas system", subtitle: "Follow the process and meet its parts." },
  safety: { title: "Safety comes first", subtitle: "Learn the hazards and choose a conservative response." },
  settings: { title: "Your learning record", subtitle: "Progress and saved work stay on this device." },
};

const safetyNotice = "Biogas is combustible and may contain toxic gases. Learn the safety fundamentals before exploring practical applications.";
const productionDisclaimer = "Results are educational estimates only. Actual biogas production depends on feedstock composition, degradability, operating conditions, digester design, and process performance. This calculator is not an engineering sizing or safety tool.";
const safetyEmergency = "If a gas leak is suspected, avoid flames, smoking, and electrical switches in the suspected gas area. Do not enter enclosed spaces. Move away to a safe location and contact emergency services or qualified personnel.";

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function numberValue(value: string): number {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? Math.max(0, number) : 0;
}

function formatVolume(value: number): string {
  return value >= 100 ? value.toFixed(0) : value >= 10 ? value.toFixed(1) : value.toFixed(2);
}

function BrandMark() {
  return (
    <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground" aria-label="Biogas Educational App">
      <Leaf size={21} strokeWidth={2.2} />
    </div>
  );
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-border bg-card shadow-sm ${className}`}>{children}</section>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-wide text-primary">{children}</p>;
}

function PageTitle({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mb-6 space-y-2">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-2xl font-semibold leading-tight text-foreground sm:text-3xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
    </div>
  );
}

function ProgressLine({ value, label }: { value: number; label?: string }) {
  const bounded = Math.min(100, Math.max(0, value));
  return (
    <div className="space-y-2">
      {label ? <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground"><span>{label}</span><span className="tabular-nums">{Math.round(bounded)}%</span></div> : null}
      <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={Math.round(bounded)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${bounded}%` }} />
      </div>
    </div>
  );
}

function NavButton({ id, label, icon: Icon, active, onClick }: { id: Section; label: string; icon: typeof Home; active: boolean; onClick: (id: Section) => void }) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      onClick={() => onClick(id)}
      className={`h-11 w-full justify-start px-3 ${active ? "font-semibold text-primary" : "text-muted-foreground"}`}
      aria-current={active ? "page" : undefined}
    >
      <Icon aria-hidden="true" size={18} />
      <span>{label}</span>
      {id === "safety" ? <span className="ml-auto size-2 rounded-full bg-destructive" aria-hidden="true" /> : null}
    </Button>
  );
}

function StatTile({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: typeof Leaf }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-lg border border-border bg-card p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-secondary text-primary"><Icon size={18} /></span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 truncate text-xl font-semibold tabular-nums text-foreground">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
      </div>
    </div>
  );
}

function DailyFact() {
  const [fact, setFact] = useState(() => getDailyFact(new Date(0)));

  useEffect(() => {
    setFact(getDailyFact(new Date()));
  }, []);

  const factIndex = dailyFacts.indexOf(fact);
  return (
    <Panel className="p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-sun-soft text-amber"><Lightbulb size={18} /></span>
        <div>
          <Eyebrow>Today’s biogas fact · {factIndex + 1} of {dailyFacts.length}</Eyebrow>
          <p className="mt-2 text-sm leading-6 text-foreground">{fact}</p>
        </div>
      </div>
    </Panel>
  );
}

function HomeScreen({ onNavigate, onOpenLesson }: { onNavigate: (id: Section) => void; onOpenLesson: (id: string) => void }) {
  const { state } = useAppStore();
  const progress = (state.completedLessons.length / chapters.length) * 100;
  const resumeChapter = chapters.find((chapter) => !state.completedLessons.includes(chapter.id)) ?? chapters[0];
  const jump = (section: Section, lessonId?: string) => {
    onNavigate(section);
    if (lessonId) onOpenLesson(lessonId);
  };

  return (
    <div className="space-y-6">
      <section className="grid overflow-hidden rounded-lg border border-border bg-secondary/60 md:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <Eyebrow>Biogas Educational App</Eyebrow>
          <h1 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">From Organic Waste to Renewable Energy</h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">Learn how microorganisms turn organic waste into biogas, and explore the science safely.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => jump("learn", resumeChapter?.id)}><BookOpen size={16} /> Start learning</Button>
            <Button variant="outline" onClick={() => jump("explore")}><Compass size={16} /> Explore biogas</Button>
          </div>
        </div>
        <div className="flex min-h-56 items-center justify-center bg-sage/60 px-6 py-5 sm:min-h-72">
          <BiogasIllustration className="h-full max-h-72 w-full max-w-[430px]" />
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div><Eyebrow>Your progress</Eyebrow><h2 className="mt-2 text-xl font-semibold text-foreground">Keep the momentum</h2></div>
            <span className="text-2xl font-semibold tabular-nums text-primary">{Math.round(progress)}%</span>
          </div>
          <ProgressLine value={progress} label={`${state.completedLessons.length} of ${chapters.length} chapters completed`} />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md bg-muted/60 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-md bg-card text-primary"><BookOpen size={18} /></span>
              <div><p className="text-xs text-muted-foreground">Up next</p><p className="font-medium text-foreground">{resumeChapter?.title ?? "All chapters complete"}</p></div>
            </div>
            <Button size="sm" variant="outline" onClick={() => jump("learn", resumeChapter?.id)}>Continue <ArrowRight size={15} /></Button>
          </div>
        </Panel>
        <DailyFact />
      </div>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3"><div><Eyebrow>Quick access</Eyebrow><h2 className="mt-1 text-xl font-semibold text-foreground">Pick up where curiosity leads</h2></div></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <QuickCard icon={Leaf} title="Biogas fundamentals" detail="Start with the essentials" onClick={() => jump("learn", "introduction")} />
          <QuickCard icon={Factory} title="Digester components" detail="See how the system connects" onClick={() => jump("explore")} />
          <QuickCard icon={BarChart3} title="Production estimator" detail="Compare illustrative yields" onClick={() => jump("calculate")} />
          <QuickCard icon={Layers3} title="Organic waste calculator" detail="Combine different feedstocks" onClick={() => jump("calculate")} />
          <QuickCard icon={Compass} title="System concepts" detail="Compare common approaches" onClick={() => jump("explore")} />
          <QuickCard icon={ShieldAlert} title="Gas safety" detail="Review hazards and response" alert onClick={() => jump("safety")} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center rounded-lg border border-border bg-sage/60 p-5 sm:p-6">
        <div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-md bg-card text-primary"><BarChart3 size={19} /></span><div><Eyebrow>Featured calculator</Eyebrow><h2 className="mt-1 font-semibold text-foreground">Estimate production, not promises</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">Explore how a feedstock choice and a low, typical, or high assumption change an educational estimate.</p></div></div>
        <Button variant="outline" onClick={() => onNavigate("calculate")}>Open estimator <ArrowRight size={16} /></Button>
      </section>

      <section className="flex flex-col gap-4 rounded-lg border border-destructive/25 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-md bg-destructive/10 text-destructive"><ShieldAlert size={20} /></span><div><p className="font-semibold text-foreground">A safety note before you explore</p><p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">{safetyNotice}</p></div></div>
        <Button variant="outline" className="shrink-0 border-destructive/30 text-destructive hover:bg-destructive/10" onClick={() => onNavigate("safety")}>Explore safety <ArrowRight size={15} /></Button>
      </section>
    </div>
  );
}

function QuickCard({ icon: Icon, title, detail, onClick, alert = false }: { icon: typeof Leaf; title: string; detail: string; onClick: () => void; alert?: boolean }) {
  return (
    <Button type="button" variant="outline" onClick={onClick} className="h-auto min-h-[76px] justify-start gap-3 whitespace-normal rounded-lg px-4 py-3 text-left">
      <span className={`grid size-9 shrink-0 place-items-center rounded-md ${alert ? "bg-destructive/10 text-destructive" : "bg-secondary text-primary"}`}><Icon size={18} /></span>
      <span className="min-w-0 flex-1"><span className="block font-semibold text-foreground">{title}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{detail}</span></span>
      <ChevronRight className="shrink-0 text-muted-foreground" size={16} />
    </Button>
  );
}

function SearchBox({ value, onChange, placeholder = "Search lessons, components, glossary…" }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
  return (
    <label className="flex h-11 min-w-0 items-center gap-2 rounded-md border border-input bg-card px-3 text-muted-foreground focus-within:ring-2 focus-within:ring-ring">
      <Search size={17} aria-hidden="true" />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" aria-label={placeholder} />
      {value ? <Button type="button" variant="ghost" size="icon" className="size-7" aria-label="Clear search" onClick={() => onChange("")}><X size={15} /></Button> : null}
    </label>
  );
}

function LessonLibrary({ onOpenLesson }: { onOpenLesson: (id: string) => void }) {
  const { state } = useAppStore();
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const filteredChapters = chapters.filter((chapter) => !normalized ||
    `${chapter.title} ${chapter.summary} ${chapter.introduction} ${chapter.sections.map((section) => `${section.heading} ${section.body}`).join(" ")}`.toLowerCase().includes(normalized));
  const matchedComponents = componentLessons.filter((item) => normalized && `${item.name} ${item.role} ${item.consideration} ${item.safety}`.toLowerCase().includes(normalized));
  const matchedSystems = systemTypes.filter((item) => normalized && `${item.name} ${item.summary} ${item.applications}`.toLowerCase().includes(normalized));
  const matchedTerms = glossary.filter((item) => normalized && `${item.term} ${item.definition} ${item.related.join(" ")}`.toLowerCase().includes(normalized));
  const completePercent = Math.round((state.completedLessons.length / chapters.length) * 100);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div><PageTitle eyebrow="12 chapters · 76 questions" title="Learn the foundations" description="Search the bundled learning library. Your reading progress stays on this device." /></div>
        <div className="flex gap-2 pb-6"><Button variant="outline" onClick={() => onOpenLesson("safety")}><ShieldAlert size={16} /> Safety</Button></div>
      </div>
      <Panel className="p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-[1fr_180px] sm:items-center">
          <SearchBox value={query} onChange={setQuery} />
          <div><ProgressLine value={completePercent} label={`${state.completedLessons.length}/${chapters.length} complete`} /></div>
        </div>
      </Panel>
      {normalized && matchedComponents.length + matchedSystems.length + matchedTerms.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-3">
          {matchedComponents.length > 0 ? <ResultGroup title="Components" items={matchedComponents.map((item) => item.name)} onClick={() => onOpenLesson("components")} /> : null}
          {matchedSystems.length > 0 ? <ResultGroup title="System concepts" items={matchedSystems.map((item) => item.name)} onClick={() => onOpenLesson("system-types")} /> : null}
          {matchedTerms.length > 0 ? <ResultGroup title="Glossary" items={matchedTerms.slice(0, 4).map((item) => item.term)} onClick={() => onOpenLesson("glossary")} /> : null}
        </div>
      ) : null}
      <div className="grid gap-3 md:grid-cols-2">
        {filteredChapters.map((chapter, index) => {
          const complete = state.completedLessons.includes(chapter.id);
          return (
            <Button key={chapter.id} type="button" variant="outline" onClick={() => onOpenLesson(chapter.id)} className="h-auto min-h-[114px] items-start justify-start gap-4 whitespace-normal rounded-lg p-4 text-left">
              <span className={`grid size-10 shrink-0 place-items-center rounded-md text-sm font-semibold ${complete ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}>{complete ? <Check size={18} /> : String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2 font-semibold text-foreground">{chapter.title}{chapter.id === "safety" ? <span className="rounded-sm bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold text-destructive">Always open</span> : null}</span><span className="mt-1 block text-sm font-normal leading-5 text-muted-foreground">{chapter.summary}</span><span className="mt-3 flex items-center gap-1 text-xs font-medium text-muted-foreground"><Clock3 size={13} /> {chapter.minutes} min <span className="mx-1">·</span>{complete ? "Completed" : "Ready when you are"}</span></span>
              <ChevronRight className="mt-1 shrink-0 text-muted-foreground" size={17} />
            </Button>
          );
        })}
        {filteredChapters.length === 0 ? <EmptyState title="No chapters found" detail="Try a different word or a broader topic." /> : null}
      </div>
    </div>
  );
}

function ResultGroup({ title, items, onClick }: { title: string; items: string[]; onClick: () => void }) {
  return <Panel className="p-4"><div className="flex items-center justify-between"><Eyebrow>{title}</Eyebrow><Button size="sm" variant="ghost" onClick={onClick}>Open <ArrowRight size={14} /></Button></div><ul className="mt-3 space-y-2 text-sm text-foreground">{items.map((item) => <li key={item} className="flex items-center gap-2"><Search size={13} className="text-muted-foreground" />{item}</li>)}</ul></Panel>;
}

function LessonDetail({ lessonId, onBack, onOpenLesson, onStartQuiz }: { lessonId: string; onBack: () => void; onOpenLesson: (id: string) => void; onStartQuiz: (id: string, label: string, questions: QuizQuestion[]) => void }) {
  const { state, completeLesson, toggleBookmark } = useAppStore();
  if (lessonId === "glossary") return <GlossaryScreen onBack={onBack} />;
  if (lessonId === "components") return <ExploreScreen initialTab="components" onBack={onBack} />;
  if (lessonId === "system-types") return <ExploreScreen initialTab="systems" onBack={onBack} />;
  const chapter = chapters.find((item) => item.id === lessonId) ?? chapters[0];
  if (!chapter) return <EmptyState title="Lesson unavailable" detail="Return to the chapter list and choose another lesson." />;
  const lessonIndex = chapters.findIndex((item) => item.id === chapter.id);
  const questions = quizQuestions.filter((question) => question.chapterId === chapter.id).slice(0, 5);
  const completed = state.completedLessons.includes(chapter.id);
  const bookmarked = state.bookmarks.includes(`lesson:${chapter.id}`);
  const previous = lessonIndex > 0 ? chapters[lessonIndex - 1] : undefined;
  const next = lessonIndex >= 0 ? chapters[lessonIndex + 1] : undefined;

  return (
    <div className="space-y-5">
      <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft size={15} /> All chapters</Button>
      <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
        <article className="space-y-5">
          <div><Eyebrow>Chapter {String(lessonIndex + 1).padStart(2, "0")} · {chapter.minutes} minute read</Eyebrow><h1 className="mt-2 text-3xl font-semibold leading-tight text-foreground">{chapter.title}</h1><p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">{chapter.introduction}</p></div>
          {chapter.id === "digestion" ? <Panel className="p-4 sm:p-5"><Eyebrow>Tap through the process</Eyebrow><div className="mt-3"><DigestionDiagram /></div></Panel> : chapter.id === "composition" ? <Panel className="p-4 sm:p-5"><Eyebrow>An illustrative gas mixture</Eyebrow><div className="mt-3"><CompositionBars /></div></Panel> : chapter.id === "components" ? <Panel className="p-4 sm:p-5"><SystemDiagram className="w-full" /></Panel> : <Panel className="flex min-h-44 items-center justify-center bg-secondary/30 p-5"><BiogasIllustration className="h-44 w-full max-w-md" /></Panel>}
          <div className="space-y-3">{chapter.sections.map((section, index) => <Panel key={section.heading} className="p-5"><div className="flex items-start gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-secondary text-sm font-semibold text-primary">{String(index + 1).padStart(2, "0")}</span><div><h2 className="font-semibold text-foreground">{section.heading}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{section.body}</p></div></div></Panel>)}</div>
          <div className="grid gap-3 md:grid-cols-2">
            <Panel className="p-5"><Eyebrow>Key concepts</Eyebrow><ul className="mt-3 space-y-2">{chapter.keyConcepts.map((concept) => <li key={concept} className="flex items-center gap-2 text-sm text-foreground"><CheckCircle2 size={15} className="text-primary" />{concept}</li>)}</ul></Panel>
            <Panel className="p-5"><Eyebrow>Real-world example</Eyebrow><p className="mt-3 text-sm leading-6 text-muted-foreground">{chapter.example}</p></Panel>
          </div>
          <div className="rounded-lg border border-primary/20 bg-secondary/60 p-5"><Eyebrow>Key takeaway</Eyebrow><p className="mt-2 text-base font-medium leading-6 text-foreground">{chapter.takeaway}</p></div>
          <Panel className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><Eyebrow>Check your understanding</Eyebrow><p className="mt-1 text-sm text-muted-foreground">{questions.length} questions · answers include explanations</p></div><Button onClick={() => onStartQuiz(chapter.id, chapter.title, questions)}><CircleHelp size={16} /> Start chapter quiz</Button></div>
          </Panel>
          <div className="flex flex-wrap justify-between gap-2">
            {previous ? <Button variant="outline" onClick={() => onOpenLesson(previous.id)}><ArrowLeft size={15} /> {previous.title}</Button> : <span />}
            {next ? <Button variant="outline" onClick={() => onOpenLesson(next.id)}>{next.title} <ArrowRight size={15} /></Button> : null}
          </div>
        </article>
        <aside className="space-y-3 lg:sticky lg:top-5 lg:self-start">
          <Panel className="p-4"><Eyebrow>Chapter status</Eyebrow><p className="mt-2 text-sm text-muted-foreground">{completed ? "This chapter is part of your completed learning." : "Mark this chapter complete when you’re ready."}</p><Button className="mt-4 w-full" variant={completed ? "secondary" : "default"} disabled={completed} onClick={() => completeLesson(chapter.id)}>{completed ? <Check size={16} /> : <CheckCircle2 size={16} />}{completed ? "Completed" : "Mark complete"}</Button><Button className="mt-2 w-full" variant="outline" onClick={() => toggleBookmark(`lesson:${chapter.id}`)}><Bookmark size={15} className={bookmarked ? "fill-current" : ""} />{bookmarked ? "Saved" : "Save chapter"}</Button></Panel>
          <Panel className="border-destructive/25 bg-destructive/5 p-4"><div className="flex items-start gap-2"><ShieldAlert size={17} className="mt-0.5 shrink-0 text-destructive" /><p className="text-xs leading-5 text-muted-foreground">This lesson is educational. Safety, operation, and system design require qualified guidance.</p></div><Button variant="ghost" size="sm" className="mt-2 px-0 text-destructive" onClick={() => onOpenLesson("safety")}>Open Safety Center <ArrowRight size={14} /></Button></Panel>
        </aside>
      </div>
    </div>
  );
}

function QuizScreen({ quiz, onExit, onComplete, onOpenSafety }: { quiz: QuizState; onExit: () => void; onComplete: (score: number, total: number) => void; onOpenSafety: () => void }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const current = quiz.questions[index];
  const score = answers.reduce((sum, answer, questionIndex) => sum + (quiz.questions[questionIndex]?.answer === answer ? 1 : 0), 0);

  function retry() {
    setIndex(0);
    setChoice(null);
    setAnswers([]);
    setFinished(false);
  }

  function advance() {
    if (choice === null || !current) return;
    const nextAnswers = [...answers, choice];
    if (index >= quiz.questions.length - 1) {
      const finalScore = nextAnswers.reduce((sum, answer, questionIndex) => sum + (quiz.questions[questionIndex]?.answer === answer ? 1 : 0), 0);
      setAnswers(nextAnswers);
      setFinished(true);
      onComplete(finalScore, quiz.questions.length);
      return;
    }
    setAnswers(nextAnswers);
    setIndex((value) => value + 1);
    setChoice(null);
  }

  if (finished) {
    const percent = Math.round((score / quiz.questions.length) * 100);
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <Panel className="p-6 text-center sm:p-8"><span className="mx-auto grid size-14 place-items-center rounded-full bg-secondary text-primary"><CheckCircle2 size={27} /></span><Eyebrow>Quiz complete</Eyebrow><h1 className="mt-2 text-3xl font-semibold text-foreground">{quiz.label}</h1><p className="mt-3 text-5xl font-semibold tabular-nums text-primary">{percent}%</p><p className="mt-2 text-sm text-muted-foreground">You answered {score} of {quiz.questions.length} questions correctly.</p><ProgressLine value={percent} label="Your score" /><div className="mt-6 flex flex-wrap justify-center gap-2"><Button onClick={retry}><RotateCcw size={15} /> Try again</Button><Button variant="outline" onClick={onExit}>Back to learning</Button></div></Panel>
        {quiz.id === "safety" ? <SafetyCallout onClick={onOpenSafety} /> : null}
      </div>
    );
  }

  if (!current) return <EmptyState title="No quiz questions available" detail="Return to the chapter list and choose another lesson." />;
  const answered = choice !== null;
  const correct = choice === current.answer;
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Button variant="ghost" size="sm" onClick={onExit}><ArrowLeft size={15} /> Exit quiz</Button>
      <Panel className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><Eyebrow>{quiz.label}</Eyebrow><h1 className="mt-1 text-xl font-semibold text-foreground">Question {index + 1} of {quiz.questions.length}</h1></div><span className="rounded-md bg-secondary px-3 py-1 text-xs font-medium text-primary">{answers.length} answered</span></div>
        <div className="mt-4"><ProgressLine value={((index + 1) / quiz.questions.length) * 100} /></div>
        <h2 className="mt-6 text-lg font-semibold leading-7 text-foreground">{current.prompt}</h2>
        <div className="mt-5 grid gap-2">
          {current.choices.map((option, optionIndex) => {
            const selected = choice === optionIndex;
            const isCorrect = answered && optionIndex === current.answer;
            const isWrongSelection = answered && selected && !correct;
            return <Button key={option} type="button" variant="outline" disabled={answered} onClick={() => setChoice(optionIndex)} className={`h-auto min-h-12 justify-start whitespace-normal p-3 text-left ${isCorrect ? "border-primary bg-secondary text-foreground" : isWrongSelection ? "border-destructive bg-destructive/5 text-foreground" : selected ? "border-primary bg-secondary text-foreground" : ""}`}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-foreground">{String.fromCharCode(65 + optionIndex)}</span><span className="flex-1">{option}</span>{isCorrect ? <CheckCircle2 className="shrink-0 text-primary" size={17} /> : isWrongSelection ? <X className="shrink-0 text-destructive" size={17} /> : null}</Button>;
          })}
        </div>
        {answered ? <div className={`mt-4 rounded-md p-4 ${correct ? "bg-secondary" : "bg-destructive/5"}`} role="status"><p className={`font-semibold ${correct ? "text-primary" : "text-destructive"}`}>{correct ? "That’s right" : "Not quite"}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{current.explanation}</p></div> : null}
        <div className="mt-5 flex justify-end"><Button disabled={!answered} onClick={advance}>{index === quiz.questions.length - 1 ? "See score" : "Next question"} <ArrowRight size={15} /></Button></div>
      </Panel>
    </div>
  );
}

function ProductionCalculator() {
  const { state, saveProduction, deleteProduction } = useAppStore();
  const [feedstockId, setFeedstockId] = useState(feedstocks[0]?.id ?? "cow-manure");
  const [amount, setAmount] = useState("10");
  const [scenario, setScenario] = useState<YieldScenario>("typical");
  const [label, setLabel] = useState("My estimate");
  const daily = estimateDailyBiogas(feedstockId, numberValue(amount), scenario);
  const selectedFeedstock = getFeedstock(feedstockId);
  const comparison = (Object.keys({ low: 0, typical: 0, high: 0 }) as YieldScenario[]).map((kind) => ({ kind, value: estimateDailyBiogas(feedstockId, numberValue(amount), kind) }));

  function save() {
    saveProduction({ id: makeId("estimate"), label: label.trim() || "Saved estimate", feedstockId, kilogramsPerDay: numberValue(amount), scenario, dailyBiogas: daily, methanePercent: selectedFeedstock.methanePercent, savedAt: new Date().toISOString() });
  }

  function reset() {
    setFeedstockId(feedstocks[0]?.id ?? "cow-manure");
    setAmount("10");
    setScenario("typical");
    setLabel("My estimate");
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(310px,0.95fr)]">
      <div className="space-y-4">
        <Panel className="p-5 sm:p-6">
          <Eyebrow>Biogas production estimator</Eyebrow><h2 className="mt-2 text-xl font-semibold text-foreground">Change one assumption at a time</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Feedstock category"><select value={feedstockId} onChange={(event) => setFeedstockId(event.target.value)} className="field-select">{feedstocks.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></Field>
            <Field label="Daily amount (kg/day)"><input inputMode="decimal" type="number" min="0" step="0.1" value={amount} onChange={(event) => setAmount(event.target.value)} className="field-input" /></Field>
            <Field label="Calculation scenario"><select value={scenario} onChange={(event) => setScenario(event.target.value as YieldScenario)} className="field-select"><option value="low">Low</option><option value="typical">Typical</option><option value="high">High</option></select></Field>
            <Field label="Estimate name"><input value={label} onChange={(event) => setLabel(event.target.value)} className="field-input" maxLength={60} /></Field>
          </div>
          <div className="mt-5 flex flex-wrap gap-2"><Button onClick={save}><Bookmark size={15} /> Save estimate</Button><Button variant="outline" onClick={reset}><RotateCcw size={15} /> Reset</Button></div>
          <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">Yield basis: {selectedFeedstock.basis}. Methane fraction is an illustrative assumption ({selectedFeedstock.methanePercent}%).</p>
        </Panel>
        <Panel className="p-5">
          <div className="flex items-center justify-between gap-3"><div><Eyebrow>Compare assumptions</Eyebrow><h3 className="mt-1 font-semibold text-foreground">Daily biogas range</h3></div><span className="text-xs text-muted-foreground">m³/day · illustrative</span></div>
          <div className="mt-5 space-y-4">{comparison.map((item) => <BarRow key={item.kind} label={item.kind} value={item.value} max={comparison[2]?.value ?? 0} unit="m³" active={item.kind === scenario} />)}</div>
        </Panel>
      </div>
      <div className="space-y-4">
        <Panel className="p-5 sm:p-6">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-md bg-secondary text-primary"><Zap size={19} /></span><div><Eyebrow>Estimate · {scenario}</Eyebrow><h2 className="text-xl font-semibold text-foreground">{formatVolume(daily)} m³/day</h2></div></div>
          <div className="mt-5 grid grid-cols-2 gap-3"><StatTile label="Weekly" value={`${formatVolume(daily * 7)} m³`} note="7-day estimate" icon={BarChart3} /><StatTile label="Monthly" value={`${formatVolume(daily * 30)} m³`} note="30-day estimate" icon={Clock3} /><StatTile label="Methane" value={`${formatVolume(daily * selectedFeedstock.methanePercent / 100)} m³`} note={`${selectedFeedstock.methanePercent}% illustrative`} icon={Flame} /><StatTile label="Feedstock" value={`${numberValue(amount)} kg`} note="per day supplied" icon={Leaf} /></div>
          <div className="mt-4 rounded-md bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">This is a simple teaching estimate based on one yield assumption. It does not predict actual output or useful energy.</div>
        </Panel>
        <Panel className="p-5">
          <div className="flex items-center justify-between gap-3"><div><Eyebrow>Saved estimates</Eyebrow><h3 className="mt-1 font-semibold text-foreground">Your local history</h3></div><span className="text-xs text-muted-foreground">{state.productionHistory.length} saved</span></div>
          {state.productionHistory.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">Saved estimates will appear here for later comparison.</p> : <ul className="mt-3 divide-y divide-border">{state.productionHistory.slice(0, 8).map((item) => <li key={item.id} className="flex items-center gap-3 py-3"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-secondary text-primary"><BarChart3 size={15} /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-foreground">{item.label}</p><p className="text-xs text-muted-foreground">{getFeedstock(item.feedstockId).label} · {item.kilogramsPerDay} kg/day · {item.scenario}</p></div><span className="whitespace-nowrap text-sm font-semibold tabular-nums text-foreground">{formatVolume(item.dailyBiogas)} m³</span><Button variant="ghost" size="icon" className="size-8 shrink-0" aria-label={`Delete ${item.label}`} onClick={() => deleteProduction(item.id)}><Trash2 size={15} /></Button></li>)}</ul>}
        </Panel>
      </div>
    </div>
  );
}

function MixedWasteCalculator() {
  const { state, saveWasteScenario, deleteWasteScenario } = useAppStore();
  const [entries, setEntries] = useState<WasteEntry[]>([{ id: "entry-1", feedstockId: feedstocks[0]?.id ?? "cow-manure", kilograms: "5", note: "" }]);
  const [scenarioName, setScenarioName] = useState("Mixed feedstock scenario");
  const calculated = useMemo(() => entries.map((entry) => {
    const feedstock = getFeedstock(entry.feedstockId);
    const kilograms = numberValue(entry.kilograms);
    const dailyBiogas = estimateDailyBiogas(entry.feedstockId, kilograms, "typical");
    return { ...entry, kilograms, dailyBiogas, methane: dailyBiogas * feedstock.methanePercent / 100, feedstock };
  }), [entries]);
  const totalKg = calculated.reduce((sum, item) => sum + item.kilograms, 0);
  const biogas = calculated.reduce((sum, item) => sum + item.dailyBiogas, 0);
  const methane = calculated.reduce((sum, item) => sum + item.methane, 0);
  const largest = calculated.reduce<(typeof calculated)[number] | undefined>((best, item) => !best || item.kilograms > best.kilograms ? item : best, undefined);

  function patchEntry(id: string, patch: Partial<WasteEntry>) {
    setEntries((current) => current.map((entry) => entry.id === id ? { ...entry, ...patch } : entry));
  }

  function save() {
    const breakdown: WasteBreakdown[] = calculated.map((entry) => ({ feedstockId: entry.feedstockId, kilogramsPerDay: entry.kilograms, note: entry.note }));
    saveWasteScenario({ id: makeId("scenario"), name: scenarioName.trim() || "Mixed feedstock scenario", savedAt: new Date().toISOString(), breakdown, totalKilogramsPerDay: totalKg, dailyBiogas: biogas, methaneVolume: methane });
  }

  function reset() {
    setEntries([{ id: makeId("entry"), feedstockId: feedstocks[0]?.id ?? "cow-manure", kilograms: "", note: "" }]);
    setScenarioName("Mixed feedstock scenario");
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)]">
      <div className="space-y-4">
        <Panel className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><Eyebrow>Organic waste calculator</Eyebrow><h2 className="mt-2 text-xl font-semibold text-foreground">Build a mix of inputs</h2><p className="mt-1 text-sm text-muted-foreground">Quantities are illustrative daily wet mass.</p></div><Button variant="outline" size="sm" onClick={() => setEntries((current) => [...current, { id: makeId("entry"), feedstockId: feedstocks[0]?.id ?? "cow-manure", kilograms: "", note: "" }])}><Plus size={15} /> Add source</Button></div>
          <div className="mt-4 space-y-3">{entries.map((entry, index) => <div key={entry.id} className="rounded-md border border-border bg-background p-3"><div className="mb-2 flex items-center justify-between"><span className="text-xs font-semibold text-muted-foreground">Source {index + 1}</span><Button variant="ghost" size="icon" className="size-8" aria-label={`Delete source ${index + 1}`} onClick={() => setEntries((current) => current.length <= 1 ? current : current.filter((item) => item.id !== entry.id))} disabled={entries.length <= 1}><Trash2 size={15} /></Button></div><div className="grid gap-2 sm:grid-cols-[1fr_140px]"><select aria-label={`Feedstock type for source ${index + 1}`} value={entry.feedstockId} onChange={(event) => patchEntry(entry.id, { feedstockId: event.target.value })} className="field-select">{feedstocks.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select><input aria-label={`Quantity in kilograms per day for source ${index + 1}`} inputMode="decimal" type="number" min="0" step="0.1" placeholder="kg/day" value={entry.kilograms} onChange={(event) => patchEntry(entry.id, { kilograms: event.target.value })} className="field-input" /></div><input aria-label={`Optional note for source ${index + 1}`} value={entry.note} maxLength={100} onChange={(event) => patchEntry(entry.id, { note: event.target.value })} placeholder="Optional note" className="field-input mt-2" /></div>)}</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]"><input aria-label="Scenario name" value={scenarioName} maxLength={60} onChange={(event) => setScenarioName(event.target.value)} className="field-input" /><Button onClick={save}><Bookmark size={15} /> Save scenario</Button><Button variant="outline" onClick={reset}><RotateCcw size={15} /> Reset</Button></div>
        </Panel>
        <Panel className="p-5"><Eyebrow>Contribution by feedstock</Eyebrow><div className="mt-4 space-y-4">{calculated.map((item) => <BarRow key={item.id} label={item.feedstock.label} value={item.kilograms} max={calculated.reduce((max, row) => Math.max(max, row.kilograms), 0)} unit="kg/day" />)}</div></Panel>
      </div>
      <div className="space-y-4">
        <Panel className="p-5 sm:p-6"><Eyebrow>Combined estimate · typical assumptions</Eyebrow><h2 className="mt-2 text-2xl font-semibold text-foreground">{formatVolume(biogas)} m³/day</h2><p className="mt-1 text-sm text-muted-foreground">Estimated biogas potential across listed feedstocks</p><div className="mt-5 grid grid-cols-2 gap-3"><StatTile label="Daily organic waste" value={`${formatVolume(totalKg)} kg`} note="all sources" icon={Layers3} /><StatTile label="Weekly waste" value={`${formatVolume(totalKg * 7)} kg`} note="7-day total" icon={Clock3} /><StatTile label="Monthly waste" value={`${formatVolume(totalKg * 30)} kg`} note="30-day total" icon={BarChart3} /><StatTile label="Methane potential" value={`${formatVolume(methane)} m³`} note="illustrative share" icon={Flame} /></div><div className="mt-4 rounded-md bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">Estimates add illustrative feedstock yields independently. Real mixtures may behave differently; mass alone does not predict gas output.</div></Panel>
        <Panel className="p-5"><Eyebrow>What this mix suggests</Eyebrow><p className="mt-3 text-sm leading-6 text-muted-foreground">{largest && totalKg > 0 ? `${largest.feedstock.label} contributes the largest listed mass at ${formatVolume(largest.kilograms)} kg/day. ` : "Add daily quantities to compare the listed sources. "}Feedstock composition, moisture, degradability, and process stability matter in addition to weight. A calculator cannot establish whether a real mixture is suitable.</p></Panel>
        <Panel className="p-5"><div className="flex items-center justify-between gap-3"><div><Eyebrow>Saved mixes</Eyebrow><h3 className="mt-1 font-semibold text-foreground">Compare your scenarios</h3></div><span className="text-xs text-muted-foreground">{state.wasteScenarios.length} saved</span></div>{state.wasteScenarios.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">Save a mix to compare it later.</p> : <ul className="mt-2 divide-y divide-border">{state.wasteScenarios.slice(0, 8).map((item) => <li key={item.id} className="flex items-center gap-3 py-3"><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-foreground">{item.name}</p><p className="text-xs text-muted-foreground">{item.breakdown.length} sources · {formatVolume(item.totalKilogramsPerDay)} kg/day</p></div><span className="whitespace-nowrap text-sm font-semibold text-foreground">{formatVolume(item.dailyBiogas)} m³</span><Button variant="ghost" size="icon" className="size-8 shrink-0" aria-label={`Delete ${item.name}`} onClick={() => deleteWasteScenario(item.id)}><Trash2 size={15} /></Button></li>)}</ul>}</Panel>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-2 text-sm font-medium text-foreground">{label}{children}</label>;
}

function BarRow({ label, value, max, unit, active = false }: { label: string; value: number; max: number; unit: string; active?: boolean }) {
  const width = max > 0 ? Math.max(value > 0 ? 2 : 0, (value / max) * 100) : 0;
  return <div><div className="mb-1.5 flex items-center justify-between gap-3 text-sm"><span className={`capitalize ${active ? "font-semibold text-primary" : "text-foreground"}`}>{label}{active ? " · selected" : ""}</span><span className="whitespace-nowrap tabular-nums text-muted-foreground">{formatVolume(value)} {unit}</span></div><div className="h-2 overflow-hidden rounded-full bg-muted"><div className={`h-full rounded-full ${active ? "bg-primary" : "bg-emerald"}`} style={{ width: `${width}%` }} /></div></div>;
}

function ExploreScreen({ initialTab = "process", onBack }: { initialTab?: ExploreTab; onBack?: () => void }) {
  const [tab, setTab] = useState<ExploreTab>(initialTab);
  const [selectedComponent, setSelectedComponent] = useState(componentLessons[0]?.id ?? "feedstock");
  const [selectedSystem, setSelectedSystem] = useState(systemTypes[0]?.id ?? "fixed-dome");
  const component = componentLessons.find((item) => item.id === selectedComponent) ?? componentLessons[0];
  const system = systemTypes.find((item) => item.id === selectedSystem) ?? systemTypes[0];
  const tabs: { id: ExploreTab; label: string }[] = [{ id: "process", label: "Process" }, { id: "components", label: "Components" }, { id: "systems", label: "System types" }, { id: "glossary", label: "Glossary" }];

  return (
    <div className="space-y-5">
      {onBack ? <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft size={15} /> Back to chapters</Button> : null}
      {!onBack ? <PageTitle eyebrow="Interactive library" title="Explore the process" description="Tap a topic to see how the biology and system pieces connect." /> : null}
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-md border border-border bg-muted/60 p-1" role="tablist" aria-label="Explore topics">{tabs.map((item) => <Button key={item.id} type="button" role="tab" aria-selected={tab === item.id} variant={tab === item.id ? "secondary" : "ghost"} size="sm" onClick={() => setTab(item.id)} className="shrink-0">{item.label}</Button>)}</div>
      {tab === "process" ? <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]"><Panel className="p-5 sm:p-6"><Eyebrow>Four connected stages</Eyebrow><h2 className="mt-2 text-xl font-semibold text-foreground">Anaerobic digestion</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Different microbial groups pass intermediate products along. Select a stage to see its role.</p><div className="mt-4"><DigestionDiagram /></div></Panel><Panel className="p-5 sm:p-6"><Eyebrow>A connected system</Eyebrow><h2 className="mt-2 text-xl font-semibold text-foreground">From feedstock to digestate</h2><div className="mt-3"><SystemDiagram className="w-full" /></div><div className="mt-4 border-t border-border pt-4"><Eyebrow>Illustrative composition</Eyebrow><div className="mt-3"><CompositionBars /></div></div></Panel></div> : null}
      {tab === "components" ? <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]"><Panel className="p-4"><Eyebrow>System components</Eyebrow><div className="mt-3 grid gap-1">{componentLessons.map((item) => <Button key={item.id} variant={selectedComponent === item.id ? "secondary" : "ghost"} className="h-auto min-h-10 justify-start whitespace-normal px-3 py-2 text-left" onClick={() => setSelectedComponent(item.id)}><ChevronRight size={15} /><span className="flex-1">{item.name}</span></Button>)}</div></Panel><Panel className="p-5 sm:p-6"><div className="flex items-start justify-between gap-4"><div><Eyebrow>Component explainer</Eyebrow><h2 className="mt-2 text-2xl font-semibold text-foreground">{component?.name}</h2></div><span className="grid size-10 shrink-0 place-items-center rounded-md bg-secondary text-primary"><Factory size={19} /></span></div><div className="mt-5 space-y-4"><TextBlock title="Purpose" text={component?.role ?? ""} /><TextBlock title="Why it matters" text={component?.why ?? ""} /><TextBlock title="Common consideration" text={component?.consideration ?? ""} /><div className="rounded-md border border-destructive/20 bg-destructive/5 p-4"><Eyebrow>Safety note</Eyebrow><p className="mt-2 text-sm leading-6 text-muted-foreground">{component?.safety}</p></div></div><div className="mt-5"><SystemDiagram className="w-full" /></div></Panel></div> : null}
      {tab === "systems" ? <div className="space-y-4"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{systemTypes.map((item) => <Button key={item.id} variant={selectedSystem === item.id ? "secondary" : "outline"} className="h-auto min-h-20 justify-start whitespace-normal rounded-lg p-4 text-left" onClick={() => setSelectedSystem(item.id)}><span className="grid size-9 shrink-0 place-items-center rounded-md bg-secondary text-primary"><Factory size={17} /></span><span className="min-w-0"><span className="block font-semibold text-foreground">{item.name}</span><span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">Conceptual overview</span></span></Button>)}</div><Panel className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="flex min-h-44 items-center justify-center rounded-md bg-secondary/60 p-4"><BiogasIllustration className="h-44 w-full max-w-xs" /></div><div><Eyebrow>System concept · not a blueprint</Eyebrow><h2 className="mt-2 text-2xl font-semibold text-foreground">{system?.name}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{system?.summary}</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><TextBlock title="Applications" text={system?.applications ?? ""} /><TextBlock title="Potential advantage" text={system?.advantages ?? ""} /><TextBlock title="Limitations" text={system?.limitations ?? ""} /><TextBlock title="Maintenance" text={system?.maintenance ?? ""} /></div><div className="mt-4 rounded-md border border-destructive/20 bg-destructive/5 p-4"><Eyebrow>Safety</Eyebrow><p className="mt-2 text-sm leading-6 text-muted-foreground">{system?.safety}</p></div></div></Panel></div> : null}
      {tab === "glossary" ? <GlossaryScreen /> : null}
    </div>
  );
}

function TextBlock({ title, text }: { title: string; text: string }) {
  return <div><h3 className="text-sm font-semibold text-foreground">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div>;
}

function GlossaryScreen({ onBack }: { onBack?: () => void }) {
  const [query, setQuery] = useState("");
  const filtered = glossary.filter((item) => `${item.term} ${item.definition} ${item.related.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="space-y-4">{onBack ? <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft size={15} /> Back to chapters</Button> : null}<div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end"><div><PageTitle eyebrow={`${glossary.length} terms`} title="Biogas glossary" description="Plain-language definitions for the words used throughout the lessons." /></div><div className="pb-6"><SearchBox value={query} onChange={setQuery} placeholder="Search terms…" /></div></div><div className="grid gap-3 md:grid-cols-2">{filtered.map((item) => <Panel key={item.term} className="p-4"><h3 className="font-semibold text-foreground">{item.term}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.definition}</p><div className="mt-3 flex flex-wrap gap-1.5">{item.related.map((related) => <span key={related} className="rounded-sm bg-secondary px-2 py-1 text-[11px] text-primary">{related}</span>)}</div></Panel>)}{filtered.length === 0 ? <EmptyState title="No terms found" detail="Try a shorter search." /> : null}</div></div>;
}

function SafetyScreen({ onStartQuiz }: { onStartQuiz: () => void }) {
  const [open, setOpen] = useState<string | null>("hazards");
  const sections = [
    { id: "hazards", title: "Gas hazards", icon: Flame, text: "Methane is combustible. Hydrogen sulfide is toxic, and smell is not a reliable detection method. Carbon dioxide can displace oxygen; oxygen-deficient environments can be fatal. Gas may accumulate without a safe visible warning." },
    { id: "pressure", title: "Pressure awareness", icon: BarChart3, text: "Gas pressure can develop within a system. Blocked pathways, improvised storage, or unsuitable equipment can create dangerous conditions. Pressure limits, protection, and gas equipment must be professionally designed and appropriately rated." },
    { id: "leaks", title: "Leak awareness", icon: ShieldAlert, text: "Damaged or corroded parts, unusual gas odors, unexpected pressure behavior, or suspected accumulation deserve a conservative response and qualified attention. Never rely on smell to detect hydrogen sulfide." },
  ];
  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-destructive/25 bg-destructive/5 p-5 sm:p-7"><div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-md bg-destructive/10 text-destructive"><ShieldAlert size={24} /></span><div><Eyebrow>Always accessible · no prerequisites</Eyebrow><h2 className="mt-2 text-2xl font-semibold text-foreground">Biogas deserves respect</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">This section explains key risks and conservative principles. It is not a substitute for emergency services, training, inspection, or qualified system design.</p></div></div></div>
      <div className="grid gap-3 md:grid-cols-3">{sections.map(({ id, title, icon: Icon, text }) => <Panel key={id} className="overflow-hidden"><Button variant="ghost" onClick={() => setOpen(open === id ? null : id)} className="h-auto min-h-16 w-full justify-start whitespace-normal rounded-none p-4 text-left"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-sun-soft text-amber"><Icon size={18} /></span><span className="flex-1 font-semibold text-foreground">{title}</span><ChevronRight size={16} className={`transition-transform ${open === id ? "rotate-90" : ""}`} /></Button>{open === id ? <p className="border-t border-border px-4 pb-4 pt-3 text-sm leading-6 text-muted-foreground">{text}</p> : null}</Panel>)}</div>
      <section className="rounded-lg border-2 border-destructive/30 bg-destructive/5 p-5 sm:p-7"><div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-md bg-destructive text-destructive-foreground"><ShieldAlert size={20} /></span><div><Eyebrow>Emergency information</Eyebrow><h2 className="mt-1 text-xl font-semibold text-foreground">If a gas leak is suspected</h2></div></div><p className="mt-4 text-sm font-medium leading-6 text-foreground">{safetyEmergency}</p></section>
      <Panel className="p-5 sm:p-6"><Eyebrow>Safe handling principles</Eyebrow><div className="mt-4 grid gap-3 sm:grid-cols-2">{["Keep ignition sources away from gas systems.", "Use appropriate ventilation and professionally designed equipment.", "Never enter digesters or confined spaces.", "Never investigate gas accumulation by entering enclosed areas.", "Do not improvise gas storage or pressure equipment.", "Follow equipment manuals and applicable regulations.", "Use qualified people for installation and inspection."].map((item) => <div key={item} className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"><CheckCircle2 size={16} className="mt-1 shrink-0 text-primary" />{item}</div>)}</div></Panel>
      <Panel className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><Eyebrow>Check what you learned</Eyebrow><h2 className="mt-1 text-xl font-semibold text-foreground">Safety quiz · 15 questions</h2><p className="mt-1 text-sm text-muted-foreground">Practice the key hazards and conservative responses.</p></div><Button onClick={onStartQuiz}><CircleHelp size={16} /> Start safety quiz</Button></Panel>
    </div>
  );
}

function SafetyCallout({ onClick }: { onClick: () => void }) {
  return <Panel className="border-destructive/25 bg-destructive/5 p-4"><p className="text-sm leading-6 text-muted-foreground">{safetyNotice}</p><Button variant="ghost" size="sm" className="mt-2 px-0 text-destructive" onClick={onClick}>Visit Safety Center <ArrowRight size={14} /></Button></Panel>;
}

function SettingsScreen() {
  const { state, setTheme, resetData } = useAppStore();
  const [resetPrompt, setResetPrompt] = useState(false);
  const topQuizScores = new Map<string, number>();
  state.quizHistory.forEach((result) => topQuizScores.set(result.quizId, Math.max(topQuizScores.get(result.quizId) ?? 0, result.percent)));
  const completedPercent = Math.round((state.completedLessons.length / chapters.length) * 100);
  function confirmReset() {
    if (resetPrompt) {
      resetData();
      setResetPrompt(false);
    } else {
      setResetPrompt(true);
    }
  }
  return (
    <div className="space-y-5">
      <PageTitle eyebrow="Stored on this device" title="Your learning record" description="The app does not create an account. Progress, bookmarks, and saved estimates live in this browser." />
      <div className="grid gap-3 sm:grid-cols-3"><StatTile label="Lessons completed" value={`${state.completedLessons.length}/${chapters.length}`} note={`${completedPercent}% learning progress`} icon={BookOpen} /><StatTile label="Quiz attempts" value={String(state.quizHistory.length)} note="Saved locally" icon={CircleHelp} /><StatTile label="Saved items" value={String(state.bookmarks.length + state.productionHistory.length + state.wasteScenarios.length)} note="Bookmarks and estimates" icon={Bookmark} /></div>
      <div className="grid gap-4 lg:grid-cols-2"><Panel className="p-5"><Eyebrow>Appearance</Eyebrow><h2 className="mt-1 font-semibold text-foreground">Theme preference</h2><div className="mt-4 flex gap-2"><Button variant={state.preferences.theme === "light" ? "secondary" : "outline"} onClick={() => setTheme("light")}>Light</Button><Button variant={state.preferences.theme === "dark" ? "secondary" : "outline"} onClick={() => setTheme("dark")}>Dark</Button></div></Panel><Panel className="p-5"><Eyebrow>About</Eyebrow><h2 className="mt-1 font-semibold text-foreground">Biogas Educational App</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">A beginner-friendly learning tool for anaerobic digestion, renewable energy, feedstocks, system concepts, and safety.</p><p className="mt-2 text-xs leading-5 text-muted-foreground">All estimates are educational only. No value in this app is an engineering specification or safety instruction.</p></Panel></div>
      <Panel className="p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><Eyebrow>Best quiz scores</Eyebrow><h2 className="mt-1 font-semibold text-foreground">Your strongest results</h2></div><span className="text-xs text-muted-foreground">{topQuizScores.size} quiz types</span></div>{topQuizScores.size === 0 ? <p className="mt-3 text-sm text-muted-foreground">Complete a quiz to see your best score here.</p> : <div className="mt-3 grid gap-2 sm:grid-cols-2">{Array.from(topQuizScores.entries()).map(([quizId, percent]) => <div key={quizId} className="flex items-center justify-between rounded-md bg-muted/60 p-3"><span className="text-sm text-foreground">{quizId === "safety" ? "Safety quiz" : chapters.find((chapter) => chapter.id === quizId)?.title ?? quizId}</span><span className="font-semibold tabular-nums text-primary">{percent}%</span></div>)}</div>}</Panel>
      <Panel className="p-5"><div className="flex items-start justify-between gap-3"><div><Eyebrow>Bookmarks</Eyebrow><h2 className="mt-1 font-semibold text-foreground">Saved chapters</h2></div><span className="text-xs text-muted-foreground">{state.bookmarks.length} saved</span></div>{state.bookmarks.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">Save a chapter while learning to find it here.</p> : <div className="mt-3 flex flex-wrap gap-2">{state.bookmarks.map((bookmark) => {const chapter = chapters.find((item) => bookmark === `lesson:${item.id}`); return chapter ? <span key={bookmark} className="rounded-md bg-secondary px-3 py-2 text-sm text-primary">{chapter.title}</span> : <span key={bookmark} className="rounded-md bg-secondary px-3 py-2 text-sm text-primary">{bookmark.replace("lesson:", "")}</span>;})}</div>}</Panel>
      <Panel className="border-destructive/20 p-5"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><Eyebrow>Reset app data</Eyebrow><h2 className="mt-1 font-semibold text-foreground">Clear this device’s learning record</h2><p className="mt-1 text-sm text-muted-foreground">This removes progress, quiz history, bookmarks, and saved estimates.</p></div><div className="flex gap-2"><Button variant="destructive" onClick={confirmReset}>{resetPrompt ? "Confirm reset" : "Reset data"}</Button>{resetPrompt ? <Button variant="outline" onClick={() => setResetPrompt(false)}>Cancel</Button> : null}</div></div></Panel>
    </div>
  );
}

function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="col-span-full rounded-lg border border-dashed border-border bg-card p-8 text-center"><span className="mx-auto grid size-10 place-items-center rounded-full bg-secondary text-primary"><Search size={18} /></span><h3 className="mt-3 font-semibold text-foreground">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{detail}</p></div>;
}

export function BiogasApp() {
  const [section, setSection] = useState<Section>("home");
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [calculatorTab, setCalculatorTab] = useState<CalculatorTab>("production");
  const [activeQuiz, setActiveQuiz] = useState<QuizState | null>(null);
  const { state, recordQuiz } = useAppStore();
  const page = sectionTitles[section];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.preferences.theme === "dark");
  }, [state.preferences.theme]);

  useEffect(() => {
    void registerAppServiceWorker();
  }, []);

  function navigate(nextSection: Section) {
    setSection(nextSection);
    setLessonId(null);
    setActiveQuiz(null);
  }

  function openLesson(id: string) {
    if (id === "glossary" || id === "components" || id === "system-types") {
      setLessonId(id);
    } else {
      setLessonId(id);
    }
    if (id === "safety") {
      setSection("safety");
      setLessonId(null);
      return;
    }
    setSection("learn");
    setActiveQuiz(null);
  }

  function startQuiz(id: string, label: string, questions: QuizQuestion[]) {
    if (questions.length === 0) return;
    setActiveQuiz({ id, label, questions });
  }

  function startSafetyQuiz() {
    startQuiz("safety", "Safety quiz", safetyQuiz);
  }

  function onQuizComplete(score: number, total: number) {
    const quiz = activeQuiz;
    if (!quiz) return;
    recordQuiz({ id: makeId("quiz"), quizId: quiz.id, label: quiz.label, score, total, percent: Math.round((score / total) * 100), completedAt: new Date().toISOString() });
  }

  const screen = activeQuiz ? <QuizScreen quiz={activeQuiz} onExit={() => setActiveQuiz(null)} onComplete={onQuizComplete} onOpenSafety={() => navigate("safety")} />
    : section === "home" ? <HomeScreen onNavigate={navigate} onOpenLesson={openLesson} />
    : section === "learn" ? lessonId ? <LessonDetail lessonId={lessonId} onBack={() => setLessonId(null)} onOpenLesson={openLesson} onStartQuiz={startQuiz} /> : <LessonLibrary onOpenLesson={openLesson} />
    : section === "calculate" ? <div className="space-y-5"><PageTitle eyebrow="Educational tools" title={page.title} description={page.subtitle} /><div className="flex w-fit gap-1 rounded-md border border-border bg-muted/60 p-1"><Button variant={calculatorTab === "production" ? "secondary" : "ghost"} size="sm" onClick={() => setCalculatorTab("production")}><BarChart3 size={15} /> Production</Button><Button variant={calculatorTab === "mixed" ? "secondary" : "ghost"} size="sm" onClick={() => setCalculatorTab("mixed")}><Layers3 size={15} /> Waste mix</Button></div>{calculatorTab === "production" ? <ProductionCalculator /> : <MixedWasteCalculator />}<p className="rounded-md border border-amber/25 bg-sun-soft/60 p-4 text-xs leading-5 text-muted-foreground">{productionDisclaimer}</p></div>
    : section === "explore" ? <ExploreScreen />
    : section === "safety" ? <div className="space-y-5"><PageTitle eyebrow="No prerequisites" title={page.title} description={page.subtitle} /><SafetyScreen onStartQuiz={startSafetyQuiz} /></div>
    : <SettingsScreen />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card px-4 py-5 md:flex">
          <div className="flex items-center gap-3 px-2"><BrandMark /><div className="min-w-0"><p className="text-sm font-semibold leading-5 text-foreground">Biogas</p><p className="text-xs text-muted-foreground">Educational App</p></div></div>
          <nav className="mt-8 space-y-1" aria-label="Main navigation">{navigation.map((item) => <NavButton key={item.id} {...item} active={section === item.id} onClick={navigate} />)}</nav>
          <div className="mt-auto space-y-2"><div className="rounded-md bg-secondary/70 p-3"><p className="text-xs font-semibold text-foreground">Your progress</p><ProgressLine value={(state.completedLessons.length / chapters.length) * 100} label={`${state.completedLessons.length}/${chapters.length} chapters`} /></div><NavButton id="settings" label="My learning" icon={Settings} active={section === "settings"} onClick={navigate} /></div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3 md:hidden"><BrandMark /><div className="min-w-0"><p className="truncate text-sm font-semibold text-foreground">Biogas Educational App</p><p className="text-xs text-muted-foreground">{page.title}</p></div></div>
              <div className="hidden min-w-0 md:block"><h1 className="text-lg font-semibold text-foreground">{page.title}</h1><p className="text-xs text-muted-foreground">{page.subtitle}</p></div>
              <div className="flex shrink-0 items-center gap-2"><Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => navigate("safety")}><ShieldAlert size={15} /> Safety</Button><Button variant="ghost" size="icon" aria-label="Open learning settings" onClick={() => navigate("settings")}><Settings size={18} /></Button></div>
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 pb-24 sm:px-6 sm:py-7 sm:pb-24 lg:px-8">{screen}</main>
        </div>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-card px-1 pb-[env(safe-area-inset-bottom)] pt-1 md:hidden" aria-label="Main navigation">{navigation.map(({ id, label, icon: Icon }) => <Button key={id} variant="ghost" onClick={() => navigate(id)} className={`h-14 flex-col gap-1 rounded-none px-1 text-[10px] ${section === id ? "text-primary" : "text-muted-foreground"}`} aria-current={section === id ? "page" : undefined}><Icon size={19} /><span>{label}</span></Button>)}</nav>
    </div>
  );
}