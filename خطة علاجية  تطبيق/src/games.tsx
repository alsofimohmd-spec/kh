import { useMemo, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  antonymPairs,
  compareQs,
  exitQs,
  meaningQs,
  orderRounds,
  reasonQs,
  solutionQs,
  sortWords,
  ar,
  type MCQ,
  type SkillId,
} from "./data";
import { Btn, Star } from "./ui";

/* ————— عناصر مشتركة ————— */

function Feedback({ ok, text }: { ok: boolean; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-4 flex items-start gap-3 rounded-xl border-2 border-ink px-4 py-3 ${
        ok ? "bg-leaf/15" : "bg-rose/10"
      }`}
      style={{ borderColor: ok ? "#2e9e5b" : "#e5486b" }}
    >
      {ok ? (
        <span className="pop-star">
          <Star size={24} />
        </span>
      ) : (
        <span className="font-display text-lg font-extrabold text-rose">✕</span>
      )}
      <p className="font-body text-sm leading-6 font-medium sm:text-base">{text}</p>
    </motion.div>
  );
}

function ResultPanel({
  correct,
  total,
  onRetry,
  onSave,
  saved,
  hint,
}: {
  correct: number;
  total: number;
  onRetry: () => void;
  onSave: () => void;
  saved: boolean;
  hint: string;
}) {
  const pct = Math.round((correct / total) * 100);
  const great = pct >= 80;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      className="mt-5 rounded-2xl border-[3px] border-dashed p-5 text-center"
      style={{ borderColor: great ? "#2e9e5b" : "#ff6b35", background: "#fffdf8" }}
    >
      <div className="mb-2 flex justify-center gap-1">
        {Array.from({ length: Math.min(5, Math.round((correct / total) * 5)) }).map((_, i) => (
          <span key={i} className="pop-star" style={{ animationDelay: `${i * 0.08}s` }}>
            <Star size={28} />
          </span>
        ))}
      </div>
      <p className="font-display text-4xl font-extrabold">
        {ar(correct)} / {ar(total)}
      </p>
      <p className="mt-1 text-sm text-ink-soft">{great ? "أحسنتِ! إتقان ممتاز 🎯".replace("🎯", "") : hint}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Btn color={great ? "#2e9e5b" : "#ff6b35"} onClick={onSave} disabled={saved}>
          {saved ? "تم حفظ النتيجة ✓" : "سجّلي النتيجة"}
        </Btn>
        <Btn color="#fffdf8" textColor="#16324f" onClick={onRetry}>
          إعادة المحاولة
        </Btn>
      </div>
    </motion.div>
  );
}

function GameFrame({
  title,
  intro,
  children,
}: {
  skill?: SkillId;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ink bg-sun shadow-[0_3px_0_#16324f]">
          <Star size={20} />
        </span>
        <div>
          <h3 className="font-display text-xl font-extrabold sm:text-2xl">{title}</h3>
          <p className="text-sm text-ink-soft">{intro}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);

/* ————— 1) ترتيب الأحداث ————— */
export function OrderGame({ onFinish }: { onFinish: (c: number, t: number) => void }) {
  const [ri, setRi] = useState(0);
  const round = orderRounds[ri];
  const [seed, setSeed] = useState(0);
  const pool = useMemo(
    () => shuffle(round.events).map((e) => e.t),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ri, seed],
  );
  const [placed, setPlaced] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [total, setTotal] = useState(0);
  const [asked, setAsked] = useState(0);
  const [saved, setSaved] = useState(false);

  const resetRound = () => {
    setPlaced([]);
    setChecked(false);
    setSeed((s) => s + 1);
  };

  const score = placed.reduce((n, t, i) => {
    const ev = round.events.find((e) => e.t === t);
    return n + (ev && ev.order === i + 1 ? 1 : 0);
  }, 0);

  const finishRound = () => {
    setChecked(true);
    setTotal((t) => t + score);
    setAsked((a) => a + round.events.length);
  };

  const next = () => {
    if (ri < orderRounds.length - 1) {
      setRi(ri + 1);
      setPlaced([]);
      setChecked(false);
      setSeed((s) => s + 1);
    }
  };

  return (
    <GameFrame
      skill="order"
      title="لُصقي الأحداث بترتيبها"
      intro="اضغطي على الأحداث بالترتيب الصحيح، من الأول إلى الأخير."
    >
      <div className="mb-3 rounded-xl border-2 border-ink/20 bg-paper/70 p-3 text-sm leading-7">
        <span className="font-display font-bold text-teal">النص: </span>
        {round.text}
      </div>
      <p className="font-display mb-2 text-sm font-bold">{round.title}</p>

      <div className="mb-4 min-h-[92px] rounded-xl border-[3px] border-dashed border-teal/60 bg-teal/5 p-3">
        <p className="mb-2 text-xs font-bold text-ink-soft">لوحة الترتيب (اضغطي لتفريغها)</p>
        <ol className="flex flex-wrap gap-2">
          {placed.length === 0 && <li className="text-sm text-ink-soft">لم تُضعي أي حدث بعد…</li>}
          {placed.map((t, i) => (
            <li key={t}>
              <button
                onClick={() => !checked && setPlaced(placed.filter((x) => x !== t))}
                className={`chip px-3 py-2 text-right text-sm ${
                  checked
                    ? round.events.find((e) => e.t === t)?.order === i + 1
                      ? "bg-leaf/25"
                      : "bg-rose/15"
                    : "bg-sun/25"
                }`}
              >
                <span className="font-display ml-2 font-extrabold">{ar(i + 1)}.</span>
                {t}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {pool
          .filter((t) => !placed.includes(t))
          .map((t) => (
            <button
              key={t}
              disabled={checked}
              onClick={() => setPlaced([...placed, t])}
              className="chip px-3 py-2 text-right text-sm hover:bg-sun/30"
            >
              {t}
            </button>
          ))}
        {pool.filter((t) => !placed.includes(t)).length === 0 && (
          <p className="text-sm font-bold text-leaf">اكتمل الترتيب!</p>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {!checked ? (
          <>
            <Btn color="#0e8f96" onClick={finishRound} disabled={placed.length !== round.events.length}>
              تحقّقي من الترتيب
            </Btn>
            <Btn color="#fffdf8" textColor="#16324f" onClick={resetRound}>
              خلط من جديد
            </Btn>
          </>
        ) : (
          <>
            <p className="flex items-center font-display text-sm font-bold">
              الجولة: {ar(score)} من {ar(round.events.length)} في مواضعها الصحيحة
            </p>
            {ri < orderRounds.length - 1 ? (
              <Btn color="#7b5ea7" onClick={next}>
                الجولة التالية
              </Btn>
            ) : (
              <Btn
                color="#ff6b35"
                onClick={() => {
                  onFinish(total, asked);
                  setSaved(true);
                }}
                disabled={saved}
              >
                {saved ? "تم حفظ النتيجة ✓" : "سجّلي النتيجة"}
              </Btn>
            )}
            <Btn color="#fffdf8" textColor="#16324f" onClick={() => { setTotal(0); setAsked(0); setRi(0); setSaved(false); resetRound(); }}>
              إعادة من البداية
            </Btn>
          </>
        )}
      </div>

      {checked && (
        <Feedback
          ok={score >= Math.ceil(round.events.length * 0.7)}
          text={
            score === round.events.length
              ? "ترتيب ممتاز! استخدمتِ تسلسل الأحداث بدقّة."
              : "راجعي الكلمات الدالة: في البداية، ثم، بعد ذلك، في النهاية."
          }
        />
      )}
    </GameFrame>
  );
}

/* ————— 2) مطابقة الأضداد ————— */
export function AntonymGame({ onFinish }: { onFinish: (c: number, t: number) => void }) {
  const left = useMemo(() => shuffle(antonymPairs.map((p, i) => ({ ...p, i }))), []);
  const right = useMemo(() => shuffle(antonymPairs.map((p, i) => ({ ...p, i }))), []);
  const [sel, setSel] = useState<{ col: "L" | "R"; i: number } | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  const pick = (col: "L" | "R", i: number) => {
    if (matched.includes(i)) return;
    if (!sel) return setSel({ col, i });
    if (sel.col === col) return setSel(sel.i === i ? null : { col, i });
    if (sel.i === i) {
      setMatched([...matched, i]);
      setSel(null);
    } else {
      setWrong(i);
      setSel(null);
      setTimeout(() => setWrong(null), 450);
    }
  };

  const done = matched.length === antonymPairs.length;

  return (
    <GameFrame
      skill="antonyms"
      title="صِلوا الكلمة بضدّها"
      intro="اضغطي كلمة في العمود الأيمن، ثم اضغطي ضدّها في العمود الأيسر."
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <ul className="space-y-2">
          {right.map((r) => {
            const ok = matched.includes(r.i);
            return (
              <li key={r.i}>
                <button
                  onClick={() => !ok && pick("R", r.i)}
                  disabled={ok}
                  className={`chip w-full px-3 py-3 text-center font-display text-base font-bold ${
                    ok
                      ? "bg-leaf/25 opacity-70"
                      : wrong === r.i
                        ? "shake bg-rose/20"
                        : sel?.col === "R" && sel.i === r.i
                          ? "bg-sun/50"
                          : ""
                  }`}
                >
                  {r.b}
                </button>
              </li>
            );
          })}
        </ul>
        <ul className="space-y-2">
          {left.map((l) => {
            const ok = matched.includes(l.i);
            return (
              <li key={l.i}>
                <button
                  onClick={() => !ok && pick("L", l.i)}
                  disabled={ok}
                  className={`chip w-full px-3 py-3 text-center font-display text-base font-bold ${
                    ok ? "bg-leaf/25 opacity-70" : sel?.col === "L" && sel.i === l.i ? "bg-teal/30" : ""
                  }`}
                >
                  {l.a}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {sel && (
        <p className="mt-3 text-sm font-bold text-teal">
          اختارتِ «{(sel.col === "L" ? left : right).find((x) => x.i === sel.i)?.a ??
            (sel.col === "L"
              ? left.find((x) => x.i === sel.i)?.a
              : right.find((x) => x.i === sel.i)?.b)}»
          — اضغطي الضدّ المناسب الآن.
        </p>
      )}

      {done ? (
        <ResultPanel
          correct={matched.length}
          total={antonymPairs.length}
          saved={saved}
          hint="حاولي مرّة أخرى: راجعي معنى كل كلمة في الجملة."
          onSave={() => {
            onFinish(matched.length, antonymPairs.length);
            setSaved(true);
          }}
          onRetry={() => {
            setMatched([]);
            setSel(null);
            setSaved(false);
          }}
        />
      ) : (
        <p className="mt-4 font-display text-sm font-bold text-ink-soft">
          {ar(matched.length)} من {ar(antonymPairs.length)} أزواج
        </p>
      )}
    </GameFrame>
  );
}

/* ————— 3) اختيارات متعددة ————— */
export function QuizGame({
  skill,
  title,
  intro,
  qs,
  onFinish,
}: {
  skill: SkillId;
  title: string;
  intro: string;
  qs: MCQ[];
  onFinish: (c: number, t: number) => void;
}) {
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [saved, setSaved] = useState(false);
  const q = qs[i];
  const last = i === qs.length - 1;

  const choose = (n: number) => {
    if (chosen !== null) return;
    setChosen(n);
    if (n === q.correct) setScore((s) => s + 1);
  };

  const advance = () => {
    if (last) return;
    setI(i + 1);
    setChosen(null);
  };

  const retry = () => {
    setI(0);
    setChosen(null);
    setScore(0);
    setSaved(false);
  };

  return (
    <GameFrame skill={skill} title={title} intro={intro}>
      <div className="mb-3 flex items-center gap-2">
        {qs.map((_, n) => (
          <span
            key={n}
            className="h-2.5 flex-1 rounded-full border border-ink/30"
            style={{ background: n < i ? "#2e9e5b" : n === i ? "#ffc53d" : "#f6ead6" }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.25 }}
        >
          <p className="font-display mb-3 text-lg leading-8 font-bold sm:text-xl">
            <span className="text-teal">{ar(i + 1)}. </span>
            {q.q}
          </p>
          <ul className="grid gap-2.5">
            {q.options.map((o, n) => {
              const isCorrect = n === q.correct;
              const state =
                chosen === null ? "idle" : isCorrect ? "ok" : chosen === n ? "bad" : "dim";
              return (
                <li key={n}>
                  <button
                    onClick={() => choose(n)}
                    disabled={chosen !== null}
                    className={`chip w-full px-4 py-3 text-right text-base leading-7 ${
                      state === "ok" ? "bg-leaf/25" : ""
                    } ${state === "bad" ? "shake bg-rose/20" : ""} ${
                      state === "dim" ? "opacity-55" : ""
                    } ${state === "idle" ? "hover:bg-sun/25" : ""}`}
                  >
                    <span className="font-display ml-2 font-extrabold text-ink-soft">
                      {ar(n + 1)})
                    </span>
                    {o}
                  </button>
                </li>
              );
            })}
          </ul>

          {chosen !== null && (
            <Feedback
              ok={chosen === q.correct}
              text={
                chosen === q.correct
                  ? (q.note ?? "إجابة صحيحة! أحسنتِ.")
                  : (q.note ?? `الإجابة الصحيحة: ${q.options[q.correct]}`)
              }
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="font-display text-sm font-bold">
          {ar(score)} صحيحة من {ar(i + (chosen !== null ? 1 : 0))}
        </span>
        {chosen !== null && !last && (
          <Btn color="#0e8f96" onClick={advance}>
            السؤال التالي
          </Btn>
        )}
        {chosen !== null && last && (
          <Btn
            color="#ff6b35"
            disabled={saved}
            onClick={() => {
              onFinish(score, qs.length);
              setSaved(true);
            }}
          >
            {saved ? "تم حفظ النتيجة ✓" : "سجّلي النتيجة"}
          </Btn>
        )}
        {saved && (
          <Btn color="#fffdf8" textColor="#16324f" onClick={retry}>
            إعادة
          </Btn>
        )}
      </div>
    </GameFrame>
  );
}

/* ————— 4) فرز أقسام الكلمة ————— */
export function SortGame({ onFinish }: { onFinish: (c: number, t: number) => void }) {
  const queue = useMemo(() => shuffle(sortWords), []);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; text: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const w = queue[idx];
  const buckets = ["اسم", "فعل", "حرف"] as const;

  const answer = (kind: (typeof buckets)[number]) => {
    if (fb) return;
    const ok = w.kind === kind;
    if (ok) setScore((s) => s + 1);
    setFb({
      ok,
      text: ok
        ? `«${w.w}» ${kind} صحيح.`
        : `«${w.w}» ${w.kind === "اسم" ? "اسم" : w.kind === "فعل" ? "فعل" : "حرف"} — لأنها ${
            w.kind === "اسم"
              ? "تدل على شخص أو مكان أو شيء"
              : w.kind === "فعل"
                ? "تدل على عمل"
                : "تربط بين الكلمات"
          }.`,
    });
  };

  const next = () => {
    setFb(null);
    if (idx === queue.length - 1) return;
    setIdx(idx + 1);
  };

  const done = idx === queue.length - 1 && fb !== null;

  return (
    <GameFrame
      skill="parts"
      title="في أي سلّة تضعين الكلمة؟"
      intro="اقرئي الكلمة ثم اختاري: اسم، فعل، أم حرف."
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="font-display text-sm font-bold text-ink-soft">
          الكلمة {ar(idx + 1)} من {ar(queue.length)}
        </span>
        <div className="h-2.5 flex-1 rounded-full border border-ink/30 bg-paper-deep">
          <div
            className="h-full rounded-full bg-teal transition-all"
            style={{ width: `${((idx + (fb ? 1 : 0)) / queue.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-5 flex justify-center">
        <motion.span
          key={w.w}
          initial={{ scale: 0.7, rotate: -6, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          className="font-display inline-block rounded-2xl border-[3px] border-ink bg-sun/40 px-8 py-4 text-3xl font-extrabold shadow-[0_5px_0_#16324f]"
        >
          {w.w}
        </motion.span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {buckets.map((b) => (
          <button
            key={b}
            onClick={() => answer(b)}
            disabled={!!fb}
            className="chip px-2 py-4 font-display text-lg font-extrabold hover:bg-teal/20"
            style={{
              background: fb && b === w.kind ? "rgba(46,158,91,.25)" : undefined,
            }}
          >
            {b}
          </button>
        ))}
      </div>

      {fb && <Feedback ok={fb.ok} text={fb.text} />}

      <div className="mt-4 flex flex-wrap gap-3">
        {fb && !done && (
          <Btn color="#0e8f96" onClick={next}>
            الكلمة التالية
          </Btn>
        )}
        {done && (
          <Btn
            color="#ff6b35"
            disabled={saved}
            onClick={() => {
              onFinish(score, queue.length);
              setSaved(true);
            }}
          >
            {saved ? "تم حفظ النتيجة ✓" : "سجّلي النتيجة"}
          </Btn>
        )}
        {done && saved && (
          <Btn
            color="#fffdf8"
            textColor="#16324f"
            onClick={() => {
              setIdx(0);
              setScore(0);
              setFb(null);
              setSaved(false);
            }}
          >
            إعادة
          </Btn>
        )}
      </div>
    </GameFrame>
  );
}

/* ————— سجل الأنشطة ————— */
export type Activity = {
  id: string;
  title: string;
  skill: SkillId;
  blurb: string;
  color: string;
  day: number;
  render: (onFinish: (c: number, t: number) => void) => ReactNode;
};

export const activities: Activity[] = [
  {
    id: "order",
    title: "رتّبي الأحداث",
    skill: "order",
    blurb: "لُصقي أحداث النصين بترتيبها الصحيح.",
    color: "#0e8f96",
    day: 2,
    render: (f) => <OrderGame onFinish={f} />,
  },
  {
    id: "antonyms",
    title: "زوج الأضداد",
    skill: "antonyms",
    blurb: "صِلوا خمس كلمات بأضدادها.",
    color: "#ff6b35",
    day: 4,
    render: (f) => <AntonymGame onFinish={f} />,
  },
  {
    id: "compare",
    title: "قارن واستنتج",
    skill: "compare",
    blurb: "أدلة من النص واستنتاجات مدعومة.",
    color: "#16324f",
    day: 5,
    render: (f) => (
      <QuizGame
        skill="compare"
        title="قارن واستنتج"
        intro="اختاري الإجابة التي يسندها دليل من النص."
        qs={compareQs}
        onFinish={f}
      />
    ),
  },
  {
    id: "meanings",
    title: "المعنى والقرينة",
    skill: "meanings",
    blurb: "معاني المفردات ودلالة الكلمة في السياق.",
    color: "#7b5ea7",
    day: 7,
    render: (f) => (
      <QuizGame
        skill="meanings"
        title="المعنى والقرينة"
        intro="ما معنى الكلمة؟ وما الجملة المجاورة التي كشفت لك المعنى؟"
        qs={meaningQs}
        onFinish={f}
      />
    ),
  },
  {
    id: "parts",
    title: "اسم؟ فعل؟ حرف؟",
    skill: "parts",
    blurb: "فرز كلمات النص في السلال الثلاثة.",
    color: "#0e8f96",
    day: 8,
    render: (f) => <SortGame onFinish={f} />,
  },
  {
    id: "reason",
    title: "لماذا؟ ولذلك",
    skill: "reason",
    blurb: "اربط كل حدث بسببه باستخدام «لأنّ» و«لذلك».",
    color: "#2e9e5b",
    day: 8,
    render: (f) => (
      <QuizGame
        skill="reason"
        title="لماذا؟ ولذلك"
        intro="اختاري السبب المناسب لكل حدث من النص."
        qs={reasonQs}
        onFinish={f}
      />
    ),
  },
  {
    id: "solutions",
    title: "المشكلة والحل",
    skill: "solutions",
    blurb: "حدّدي المشكلة والحل الوارد، ثم اقترحي حلًا آخر.",
    color: "#ffc53d",
    day: 9,
    render: (f) => (
      <QuizGame
        skill="solutions"
        title="المشكلة والحل"
        intro="من النص: ما المشكلة؟ ما الحل؟ وما حلّك أنت؟"
        qs={solutionQs}
        onFinish={f}
      />
    ),
  },
  {
    id: "exit",
    title: "تذكرة الخروج",
    skill: "order",
    blurb: "خمسة أسئلة سريعة من كل المهارات.",
    color: "#e5486b",
    day: 10,
    render: (f) => (
      <QuizGame
        skill="order"
        title="تذكرة الخروج"
        intro="اختبار سريع: خمس مهارات في خمسة أسئلة."
        qs={exitQs}
        onFinish={f}
      />
    ),
  },
];
