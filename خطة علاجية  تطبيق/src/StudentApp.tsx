import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AVERAGE,
  analysis,
  days,
  differentiation,
  routine,
  skillName,
  targets,
  videoLinks,
  ar,
  type SkillId,
} from "./data";
import { activities } from "./games";
import { bestBySkill, toggleDay, useApp, logAttempt } from "./store";
import { Btn, Logo, Meter, NumBadge, PaperCard, SectionTitle, Star, Stamp } from "./ui";
import Worksheets from "./Worksheets";
import { IMG } from "./assets";

type Tab = "home" | "map" | "do" | "sheets" | "videos" | "progress";

const TABS: { id: Tab; label: string; color: string }[] = [
  { id: "home", label: "الصفحة الأولى", color: "#ffc53d" },
  { id: "map", label: "خريطة الطريق", color: "#0e8f96" },
  { id: "do", label: "الأنشطة التفاعلية", color: "#ff6b35" },
  { id: "sheets", label: "أوراق العمل", color: "#7b5ea7" },
  { id: "videos", label: "فيديوهات عين", color: "#e5486b" },
  { id: "progress", label: "تقدّمي", color: "#2e9e5b" },
];

const baseline: Record<SkillId, number> = {
  parts: 94.7,
  meanings: 91.2,
  context: 94.7,
  antonyms: 84.2,
  order: 64.9,
  reason: 89.5,
  compare: 80.7,
  solutions: 91.2,
};
const targetMap: Partial<Record<SkillId, number>> = { order: 80, compare: 88, antonyms: 90, meanings: 90, solutions: 90 };

const STATIONS = [
  { x: 60, y: 250 },
  { x: 152, y: 176 },
  { x: 246, y: 150 },
  { x: 340, y: 196 },
  { x: 434, y: 254 },
  { x: 528, y: 252 },
  { x: 622, y: 204 },
  { x: 716, y: 140 },
  { x: 812, y: 116 },
  { x: 922, y: 176 },
];

export default function StudentApp({ onLogout }: { onLogout: () => void }) {
  const app = useApp();
  const [tab, setTab] = useState<Tab>("home");
  const [game, setGame] = useState<string | null>(null);
  const [day, setDay] = useState(2);

  const best = useMemo(() => bestBySkill(app.attempts), [app.attempts]);
  const stars = app.attempts.filter((a) => a.correct / a.total >= 0.8).length;
  const name = app.student?.name ?? "طالبة";

  const skillValue = (id: SkillId) => {
    const b = best.get(id);
    return b ? Math.round((b.correct / b.total) * 100) : baseline[id];
  };

  const activeDay = days.find((d) => d.n === day)!;

  return (
    <div className="min-h-screen">
      {/* ——— الشريط العلوي ——— */}
      <header className="no-print sticky top-0 z-40 border-b-2 border-ink/15 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Logo size={42} />
          <div className="min-w-0 flex-1">
            <h1 className="font-display truncate text-lg leading-6 font-extrabold sm:text-xl">
              دفتر الخطة العلاجية
            </h1>
            <p className="truncate text-xs text-ink-soft sm:text-sm">
              لغتي • الصف الثالث الابتدائي • مهارات القراءة
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full border-2 border-ink bg-sun/40 px-3 py-1 font-display text-sm font-bold sm:inline-flex">
              <Star size={16} /> {ar(stars)}
            </span>
            <span className="flex items-center gap-2 rounded-full border-2 border-ink bg-teal/15 px-3 py-1 font-display text-sm font-bold">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal text-xs text-white">
                {name.slice(0, 1)}
              </span>
              {name}
            </span>
            <button
              onClick={onLogout}
              className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold hover:bg-rose/15"
            >
              خروج
            </button>
          </div>
        </div>
        {/* تبويبات الجوال */}
        <nav className="flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                setGame(null);
              }}
              className={`shrink-0 rounded-full border-2 border-ink px-3 py-1 font-display text-sm font-bold ${
                tab === t.id ? "text-ink" : "bg-paper-deep/70"
              }`}
              style={{ background: tab === t.id ? t.color : undefined, color: tab === t.id && t.color === "#16324f" ? "#fffdf8" : undefined }}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6">
        {/* ——— فهرس الدفتر (عمود لاصق) ——— */}
        <aside className="no-print hidden w-56 shrink-0 lg:block">
          <div className="sticky top-28">
            <p className="font-display mb-3 text-xs font-bold tracking-[0.25em] text-ink-soft">فهرس الدفتر</p>
            <ul className="space-y-2">
              {TABS.map((t, i) => (
                <li key={t.id}>
                  <button
                    onClick={() => {
                      setTab(t.id);
                      setGame(null);
                    }}
                    className={`flex w-full items-center gap-2 rounded-r-xl border-2 border-ink px-3 py-2.5 text-right font-display text-sm font-bold transition-all ${
                      tab === t.id ? "-translate-x-2 shadow-[0_4px_0_#16324f]" : "bg-paper-deep/60 hover:-translate-x-1"
                    }`}
                    style={{ background: tab === t.id ? t.color : undefined, color: tab === t.id && t.color === "#16324f" ? "#fffdf8" : undefined }}
                  >
                    <span className="font-extrabold opacity-70">{ar(i + 1)}</span>
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border-2 border-dashed border-ink/30 p-3 text-xs leading-6 text-ink-soft">
              مدة الجلسة العلاجية: <strong className="text-ink">25–30 دقيقة</strong>
              <br />
              استرجاع • فيديو • نمذجة • ورقة عمل • تذكرة خروج
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab + (game ?? "")}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              {tab === "home" && <Home stars={stars} done={app.daysDone.length} onGo={setTab} />}
              {tab === "map" && (
                <RoadMap
                  day={day}
                  setDay={setDay}
                  activeDay={activeDay}
                  doneDays={app.daysDone}
                  onToggle={toggleDay}
                />
              )}
              {tab === "do" && (
                <Activities
                  active={game}
                  setActive={setGame}
                  onFinish={(id, skill, c, t) => logAttempt({ game: id, skill, correct: c, total: t, at: Date.now() })}
                />
              )}
              {tab === "sheets" && <Worksheets showKeys={false} />}
              {tab === "videos" && <Videos />}
              {tab === "progress" && (
                <Progress
                  values={Object.fromEntries(
                    (["parts", "meanings", "context", "antonyms", "order", "reason", "compare", "solutions"] as SkillId[]).map(
                      (id) => [id, skillValue(id)],
                    ),
                  ) as Record<SkillId, number>}
                  attempts={app.attempts}
                  daysDone={app.daysDone}
                  stars={stars}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <footer className="no-print border-t-2 border-ink/15 bg-paper-deep/50 py-6 text-center text-xs text-ink-soft">
        الخطة مبنية على تحليل المؤشرات المرفق • روابط الفيديو تفتح بحثًا في يوتيوب عن قناة عين/عين دروس • نصوص
        الأنشطة من إعداد الخطة وليست اقتباسًا من كتاب لغتي.
      </footer>
    </div>
  );
}

/* ————————— الصفحة الأولى ————————— */
function Home({ stars, done, onGo }: { stars: number; done: number; onGo: (t: Tab) => void }) {
  return (
    <div className="space-y-8">
      <section className="paper-card relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.garden} alt="طالبتان تجمعان النفايات في حديقة المدرسة" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-paper via-paper/95 to-paper/55 sm:via-paper/90 sm:to-paper/20" />
        </div>
        <div className="relative max-w-xl p-6 sm:p-8">
          <span className="stamp mb-3 inline-block px-3 py-1 text-[11px] font-bold text-rose">
            أولوية علاجية مرتفعة
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold sm:text-4xl">
            أسبوعان…
            <br />
            <span className="text-teal">لترتيب أحداث النص</span>
          </h2>
          <p className="mt-3 max-w-md text-base leading-7 text-ink-soft">
            إيقان ترتيب الأحداث <strong className="text-ink">{ar(64.9)}٪</strong> — الهدف{" "}
            <strong className="text-leaf">{ar(80)}٪</strong> فأعلى. ابدئي بخريطة الطريق العشرة، وحصّلي نجومك في
            الأنشطة التفاعلية.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Btn color="#ff6b35" onClick={() => onGo("map")}>
              خريطة الطريق العشرة
            </Btn>
            <Btn color="#fffdf8" textColor="#16324f" onClick={() => onGo("do")}>
              ابدئي نشاطًا
            </Btn>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { n: `${ar(AVERAGE)}٪`, l: "متوسط إتقان المؤشرات", c: "#0e8f96" },
          { n: ar(done), l: "يومًا منجزًا من 10", c: "#7b5ea7" },
          { n: ar(stars), l: "نجوم مكتسبة", c: "#ffc53d" },
          { n: ar(8), l: "مهارات مستهدفة", c: "#e5486b" },
        ].map((s) => (
          <div key={s.l} className="paper-card p-4 text-center" style={{ borderTop: `6px solid ${s.c}` }}>
            <p className="font-display text-3xl font-extrabold" style={{ color: s.c }}>
              {s.n}
            </p>
            <p className="mt-1 text-xs leading-5 text-ink-soft">{s.l}</p>
          </div>
        ))}
      </section>

      <section>
        <SectionTitle kicker="كل يوم" title="الروتين اليومي للجلسة العلاجية" />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {routine.map((r, i) => (
            <li key={r.title} className="paper-card flex gap-3 p-4" style={{ transform: `rotate(${i % 2 ? 0.3 : -0.3}deg)` }}>
              <NumBadge n={i + 1} color={["#ffc53d", "#0e8f96", "#ff6b35", "#7b5ea7", "#2e9e5b"][i]} size={38} />
              <div>
                <p className="font-display font-extrabold">{r.title}</p>
                <p className="text-xs font-bold text-teal">{r.time}</p>
                <p className="mt-1 text-sm leading-6 text-ink-soft">{r.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <PaperCard tape="#e5486b">
          <SectionTitle kicker="المستهدف" title="بنهاية الأسبوعين" color="#e5486b" />
          <ul className="space-y-2 text-sm leading-7">
            {targets.map((t) => (
              <li key={t} className="flex gap-2">
                <Star size={18} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </PaperCard>
        <PaperCard tape="#0e8f96">
          <SectionTitle kicker="التمايز" title="ثلاث مستويات للتدريب" color="#0e8f96" />
          <ul className="space-y-3">
            {differentiation.map((d) => (
              <li key={d.level} className="rounded-xl border-2 p-3" style={{ borderColor: d.color, background: `${d.color}12` }}>
                <p className="font-display font-extrabold" style={{ color: d.color }}>
                  {d.level}
                </p>
                <p className="text-sm leading-6">{d.desc}</p>
              </li>
            ))}
          </ul>
        </PaperCard>
      </section>

      <section>
        <SectionTitle kicker="أين نحن" title="تحليل المؤشرات الثمانية" color="#16324f" />
        <div className="paper-card p-5">
          <ul className="grid gap-4 sm:grid-cols-2">
            {analysis.map((a) => (
              <li key={a.skill}>
                <Meter
                  label={a.skill}
                  value={a.mastery}
                  color={a.mastery < 70 ? "#e5486b" : a.mastery < 85 ? "#ff6b35" : "#2e9e5b"}
                  sub={a.action}
                />
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg bg-sun/20 p-3 text-sm leading-6">
            يُوجَّه الوقت الأكبر إلى <strong>ترتيب الأحداث</strong>، ثم <strong>المقارنة والاستنتاج</strong> و
            <strong>الأضداد</strong>. يبدأ التنفيذ بفحص قصير لتحديد الطالبات المحتاجات إلى دعم في كل مهارة.
          </p>
        </div>
      </section>
    </div>
  );
}

/* ————————— خريطة الطريق ————————— */
function RoadMap({
  day,
  setDay,
  activeDay,
  doneDays,
  onToggle,
}: {
  day: number;
  setDay: (n: number) => void;
  activeDay: (typeof days)[number];
  doneDays: number[];
  onToggle: (n: number) => void;
}) {
  const path = STATIONS.map((s, i) => `${i === 0 ? "M" : "L"}${s.x},${s.y}`).join(" ");
  return (
    <div className="space-y-6">
      <SectionTitle kicker="عشرة أيام دراسية" title="خريطة الطريق العلاجية" />
      <div className="paper-card overflow-x-auto p-4">
        <svg viewBox="0 0 980 320" className="block h-auto w-full min-w-[760px]" role="img" aria-label="مسار العشرة أيام">
          <path
            d={path}
            fill="none"
            stroke="#16324f"
            strokeWidth="7"
            strokeDasharray="16 13"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
          />
          {STATIONS.map((s, i) => {
            const n = i + 1;
            const isDone = doneDays.includes(n);
            const isSel = day === n;
            return (
              <g
                key={n}
                transform={`translate(${s.x} ${s.y})`}
                onClick={() => setDay(n)}
                role="button"
                tabIndex={0}
                aria-label={`اليوم ${n}: ${days[i].skill}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setDay(n);
                  }
                }}
                style={{ cursor: "pointer", outline: "none" }}
              >
                <circle r={isSel ? 34 : 30} fill={isDone ? "#2e9e5b" : "#ffc53d"} stroke="#16324f" strokeWidth="4" />
                <text
                  textAnchor="middle"
                  dy="9"
                  fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif"
                  fontSize="26"
                  fontWeight="800"
                  fill="#16324f"
                >
                  {ar(n)}
                </text>
                {isDone && (
                  <g transform="translate(20 -26)">
                    <circle r="13" fill="#fffdf8" stroke="#16324f" strokeWidth="3" />
                    <path
                      d="M0 -8l2.4 5 5.4.7-4 3.8 1 5.4L0 3.6l-4.8 2.6 1-5.4-4-3.8 5.4-.7z"
                      fill="#ffc53d"
                      stroke="#16324f"
                      strokeWidth="1.4"
                    />
                  </g>
                )}
                {isSel && <circle r={40} fill="none" stroke="#ff6b35" strokeWidth="4" strokeDasharray="6 7" />}
                <text textAnchor="middle" dy="52" fontSize="15" fontFamily="Tajawal, sans-serif" fontWeight="700" fill="#4a6480">
                  {days[i].skill.length > 16 ? days[i].skill.slice(0, 15) + "…" : days[i].skill}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <PaperCard tape="#ff6b35">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <NumBadge n={activeDay.n} color="#ffc53d" size={52} />
          <div>
            <h3 className="font-display text-xl font-extrabold">{activeDay.skill}</h3>
            <p className="text-sm text-ink-soft">اليوم {ar(activeDay.n)} من {ar(10)}</p>
          </div>
          <span className="mr-auto">
            <Btn
              color={doneDays.includes(activeDay.n) ? "#2e9e5b" : "#fffdf8"}
              textColor={doneDays.includes(activeDay.n) ? "#fffdf8" : "#16324f"}
              onClick={() => onToggle(activeDay.n)}
            >
              {doneDays.includes(activeDay.n) ? "اليوم منجز ✓" : "علّمي اليوم كمنجز"}
            </Btn>
          </span>
        </div>

        <ul className="grid gap-3 text-sm leading-7 sm:grid-cols-2">
          <li className="rounded-xl border-2 border-ink/20 bg-paper/70 p-3">
            <p className="font-display mb-1 font-extrabold text-teal">النشاط</p>
            {activeDay.activity}
          </li>
          <li className="rounded-xl border-2 border-ink/20 bg-paper/70 p-3">
            <p className="font-display mb-1 font-extrabold text-coral">الفيديو</p>
            {activeDay.video}
          </li>
          <li className="rounded-xl border-2 border-ink/20 bg-paper/70 p-3">
            <p className="font-display mb-1 font-extrabold text-grape">ورقة العمل والهدف</p>
            {activeDay.worksheet}
          </li>
          <li className="rounded-xl border-2 border-ink/20 bg-paper/70 p-3">
            <p className="font-display mb-1 font-extrabold text-leaf">مؤشر التحقق</p>
            {activeDay.objective}
          </li>
        </ul>

        {activeDay.img && (
          <div className="mt-4 overflow-hidden rounded-xl border-2 border-ink/20">
            <img src={IMG[activeDay.img]} alt="" className="h-44 w-full object-cover" />
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <Btn color="#0e8f96" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            {day > 1 ? "اليوم السابق" : "ابدئي من هنا"}
          </Btn>
          {day < 10 && (
            <Btn color="#7b5ea7" onClick={() => setDay(day + 1)}>
              اليوم التالي
            </Btn>
          )}
        </div>
      </PaperCard>
    </div>
  );
}

/* ————————— الأنشطة ————————— */
function Activities({
  active,
  setActive,
  onFinish,
}: {
  active: string | null;
  setActive: (id: string | null) => void;
  onFinish: (id: string, skill: SkillId, c: number, t: number) => void;
}) {
  const current = activities.find((a) => a.id === active);
  return (
    <div className="space-y-5">
      <SectionTitle kicker="تدرّبي واربحي نجومًا" title="الأنشطة التفاعلية للمهارات" color="#ff6b35" />
      {!current && (
        <div className="grid gap-4 sm:grid-cols-2">
          {activities.map((a, i) => (
            <button
              key={a.id}
              onClick={() => setActive(a.id)}
              className={`paper-card group p-5 text-right transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-0 ${
                i % 2 ? "rotate-[0.4deg]" : "rotate-[-0.4deg]"
              }`}
              style={{ borderTop: `7px solid ${a.color}` }}
            >
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-ink font-display font-extrabold"
                  style={{ background: a.color, color: a.color === "#ffc53d" || a.color === "#ff6b35" ? "#16324f" : "#fffdf8" }}
                >
                  {ar(i + 1)}
                </span>
                <h3 className="font-display text-lg font-extrabold">{a.title}</h3>
              </div>
              <p className="text-sm leading-6 text-ink-soft">{a.blurb}</p>
              <p className="mt-2 text-xs font-bold" style={{ color: a.color }}>
                المهارة: {skillName(a.skill)} • اليوم {ar(a.day)}
              </p>
              <span className="font-display mt-3 inline-block text-sm font-extrabold underline decoration-sun decoration-4 underline-offset-4">
                افتحي النشاط
              </span>
            </button>
          ))}
        </div>
      )}
      {current && (
        <div className="space-y-4">
          <button
            onClick={() => setActive(null)}
            className="font-display rounded-full border-2 border-ink bg-paper-deep px-4 py-1.5 text-sm font-bold hover:bg-sun/40"
          >
            ← كل الأنشطة
          </button>
          <PaperCard tape={current.color}>
            {current.render((c, t) => onFinish(current.id, current.skill, c, t))}
          </PaperCard>
        </div>
      )}
    </div>
  );
}

/* ————————— الفيديوهات ————————— */
function Videos() {
  return (
    <div className="space-y-5">
      <SectionTitle kicker="قناة عين / عين دروس" title="روابط البحث عن فيديو مناسب" color="#e5486b" />
      <div className="rounded-xl border-2 border-rose/50 bg-rose/10 p-4 text-sm leading-7">
        <strong className="font-display">تنبيه:</strong> الروابط أدناه تفتح <u>نتائج بحث</u> في يوتيوب باسم «قناة
        عين/عين دروس» والمهارة، وليست روابط لفيديوهات مفردة تم التحقق منها. اختاري من النتائج مقطعًا نشره القناة
        الرسمية ومناسبًا للصف الثالث والدرس الجاري.
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {videoLinks.map((v, i) => (
          <a
            key={v.skill}
            href={v.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`paper-card block p-5 transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-0 ${
              i % 2 ? "rotate-[0.3deg]" : "rotate-[-0.3deg]"
            }`}
            style={{ borderRight: "8px solid #e5486b" }}
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-ink bg-rose text-white font-display font-extrabold">
                {ar(i + 1)}
              </span>
              <h3 className="font-display font-extrabold">{v.skill}</h3>
            </div>
            <p className="text-sm text-ink-soft">{v.label}</p>
            <p className="mt-2 rounded-lg bg-teal/10 p-2 text-sm leading-6">
              <strong className="font-display text-teal">التوظيف: </strong>
              {v.tip}
            </p>
            <span className="font-display mt-2 inline-block text-sm font-extrabold text-rose">
              افتحي نتائج البحث ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ————————— التقدّم ————————— */
function Progress({
  values,
  attempts,
  daysDone,
  stars,
}: {
  values: Record<SkillId, number>;
  attempts: { game: string; skill: SkillId; correct: number; total: number; at: number }[];
  daysDone: number[];
  stars: number;
}) {
  const order = ["order", "compare", "antonyms", "reason", "meanings", "context", "solutions", "parts"] as SkillId[];
  return (
    <div className="space-y-6">
      <SectionTitle kicker="سجلّي" title="تقدّمي في المهارات الثماني" color="#2e9e5b" />
      <div className="grid gap-4 sm:grid-cols-2">
        {order.map((id) => (
          <div key={id} className="paper-card p-4">
            <Meter
              label={skillName(id)}
              value={values[id]}
              target={targetMap[id]}
              color={values[id] >= (targetMap[id] ?? 85) ? "#2e9e5b" : values[id] < 70 ? "#e5486b" : "#ff6b35"}
              sub={targetMap[id] ? `المستهدف ${ar(targetMap[id])}٪` : "المحافظة على الأداء"}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { n: ar(daysDone.length), l: "أيام منجزة", c: "#7b5ea7" },
          { n: ar(stars), l: "نجوم", c: "#ffc53d" },
          { n: ar(attempts.length), l: "محاولة مسجّلة", c: "#0e8f96" },
        ].map((s) => (
          <div key={s.l} className="paper-card p-4 text-center">
            <p className="font-display text-3xl font-extrabold" style={{ color: s.c }}>
              {s.n}
            </p>
            <p className="text-xs text-ink-soft">{s.l}</p>
          </div>
        ))}
      </div>

      <PaperCard tape="#16324f">
        <div className="mb-3 flex items-center gap-3">
          <Stamp text="آخر المحاولات" color="#16324f" />
        </div>
        {attempts.length === 0 ? (
          <p className="rounded-xl border-2 border-dashed border-ink/30 p-6 text-center text-sm text-ink-soft">
            لا محاولات بعد. افتحي «الأنشطة التفاعلية» وابدئي بـ«رتّبي الأحداث» — أولوية الخطة!
          </p>
        ) : (
          <ul className="space-y-2">
            {attempts.slice(0, 12).map((a, i) => {
              const pct = Math.round((a.correct / a.total) * 100);
              return (
                <li key={i} className="flex items-center gap-3 border-b border-dotted border-ink/25 pb-2 text-sm">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink font-display font-extrabold"
                    style={{ background: pct >= 80 ? "#2e9e5b" : "#ff6b35", color: "#fffdf8" }}
                  >
                    {ar(pct)}٪
                  </span>
                  <span className="font-display font-bold">{skillName(a.skill)}</span>
                  <span className="text-ink-soft">
                    {ar(a.correct)}/{ar(a.total)}
                  </span>
                  <span className="mr-auto text-xs text-ink-soft">
                    {new Date(a.at).toLocaleDateString("ar-SA")}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </PaperCard>
    </div>
  );
}
