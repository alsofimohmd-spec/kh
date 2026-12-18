import { useState } from "react";
import { motion } from "framer-motion";
import {
  AVERAGE,
  analysis,
  answerKeys,
  days,
  decisionRules,
  targets,
  videoLinks,
  ar,
  type SkillId,
} from "./data";
import { setState, useApp, type ClassRow } from "./store";
import { Btn, Logo, Meter, NumBadge, PaperCard, SectionTitle, Stamp, Star } from "./ui";
import Worksheets from "./Worksheets";

type Tab = "dash" | "plan" | "keys" | "videos" | "setup";

const TABS: { id: Tab; label: string; color: string }[] = [
  { id: "dash", label: "لوحة النتائج", color: "#0e8f96" },
  { id: "plan", label: "الخطة الزمنية", color: "#ffc53d" },
  { id: "keys", label: "أوراق العمل والمفتاح", color: "#7b5ea7" },
  { id: "videos", label: "روابط الفيديو", color: "#e5486b" },
  { id: "setup", label: "الإعدادات والتصدير", color: "#2e9e5b" },
];

const TRACK: { id: SkillId; label: string }[] = [
  { id: "order", label: "ترتيب الأحداث" },
  { id: "antonyms", label: "الأضداد" },
  { id: "compare", label: "المقارنة والاستنتاج" },
];

const DEMO: ClassRow[] = [
  { id: "1", name: "نورة", pre: { order: 50, antonyms: 75, compare: 70 }, post: { order: 85, antonyms: 95, compare: 90 } },
  { id: "2", name: "ريما", pre: { order: 60, antonyms: 80, compare: 75 }, post: { order: 80, antonyms: 90, compare: 85 } },
  { id: "3", name: "جواهر", pre: { order: 55, antonyms: 70, compare: 65 }, post: { order: 70, antonyms: 85, compare: 80 } },
  { id: "4", name: "لمى", pre: { order: 80, antonyms: 90, compare: 85 }, post: { order: 95, antonyms: 100, compare: 95 } },
  { id: "5", name: "سارة", pre: { order: 65, antonyms: 85, compare: 80 }, post: { order: 85, antonyms: 95, compare: 90 } },
  { id: "6", name: "هيا", pre: { order: 55, antonyms: 75, compare: 70 }, post: { order: 75, antonyms: 85, compare: 85 } },
];

export default function TeacherApp({ onLogout }: { onLogout: () => void }) {
  const app = useApp();
  const [tab, setTab] = useState<Tab>("dash");
  const [msg, setMsg] = useState("");

  const rows = app.rows;
  const setRows = (r: ClassRow[]) => setState({ rows: r });

  const addRow = () =>
    setRows([
      ...rows,
      { id: String(Date.now()), name: "", pre: { order: 0, antonyms: 0, compare: 0 }, post: { order: 0, antonyms: 0, compare: 0 } },
    ]);

  const patchRow = (id: string, patch: Partial<ClassRow>) =>
    setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const avg = (key: "pre" | "post") => {
    if (!rows.length) return 0;
    const vals = rows.flatMap((r) => TRACK.map((t) => r[key][t.id] ?? 0));
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ rows, exportedAt: new Date().toISOString() }, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "سجل-التقدم.json";
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg("تم تنزيل الملف. ارفعيه إلى مستودع GitHub ثم فعّليه في Netlify كملف بيانات.");
  };

  const importJson = (file: File) => {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const data = JSON.parse(String(fr.result));
        if (Array.isArray(data.rows)) {
          setRows(data.rows);
          setMsg("تم استيراد السجل بنجاح ✓");
        } else setMsg("الملف غير صالح.");
      } catch {
        setMsg("تعذّرت قراءة الملف.");
      }
    };
    fr.readAsText(file);
  };

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-40 border-b-2 border-ink/15 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Logo size={42} />
          <div className="min-w-0 flex-1">
            <h1 className="font-display truncate text-lg font-extrabold sm:text-xl">حساب المعلمة – لوحة الخطة</h1>
            <p className="truncate text-xs text-ink-soft sm:text-sm">
              لغتي • ثالث ابتدائي • متابعة الإتقان واتخاذ القرار
            </p>
          </div>
          <button
            onClick={onLogout}
            className="rounded-full border-2 border-ink px-3 py-1 text-sm font-bold hover:bg-rose/15"
          >
            خروج
          </button>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="shrink-0 rounded-full border-2 border-ink px-3 py-1 font-display text-sm font-bold"
              style={{ background: tab === t.id ? t.color : undefined }}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6">
        <aside className="no-print hidden w-56 shrink-0 lg:block">
          <div className="sticky top-28">
            <p className="font-display mb-3 text-xs font-bold tracking-[0.25em] text-ink-soft">فهرس المعلمة</p>
            <ul className="space-y-2">
              {TABS.map((t, i) => (
                <li key={t.id}>
                  <button
                    onClick={() => setTab(t.id)}
                    className={`flex w-full items-center gap-2 rounded-r-xl border-2 border-ink px-3 py-2.5 text-right font-display text-sm font-bold transition-all ${
                      tab === t.id ? "-translate-x-2 shadow-[0_4px_0_#16324f]" : "bg-paper-deep/60 hover:-translate-x-1"
                    }`}
                    style={{ background: tab === t.id ? t.color : undefined }}
                  >
                    <span className="opacity-70">{ar(i + 1)}</span>
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {tab === "dash" && (
            <div className="space-y-6">
              <SectionTitle kicker="الملف المرفق" title="تحليل النتائج وتحديد المستهدفات" />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { n: `${ar(AVERAGE)}٪`, l: "متوسط الإتقان", c: "#0e8f96" },
                  { n: `${ar(64.9)}٪`, l: "ترتيب الأحداث – أولوية", c: "#e5486b" },
                  { n: ar(rows.length), l: "طالبة في السجل", c: "#7b5ea7" },
                  { n: ar(app.daysDone.length), l: "يومًا من الخطة", c: "#2e9e5b" },
                ].map((s) => (
                  <div key={s.l} className="paper-card p-4 text-center" style={{ borderTop: `6px solid ${s.c}` }}>
                    <p className="font-display text-3xl font-extrabold" style={{ color: s.c }}>
                      {s.n}
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">{s.l}</p>
                  </div>
                ))}
              </div>

              <PaperCard tape="#e5486b">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-right">
                    <thead>
                      <tr className="bg-teal/15">
                        <th className="border-2 border-ink/30 p-2 font-display">المهارة</th>
                        <th className="border-2 border-ink/30 p-2 font-display">نسبة الإتقان</th>
                        <th className="border-2 border-ink/30 p-2 font-display">الإجراء</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.map((a) => {
                        const hot = a.mastery < 70;
                        return (
                          <tr key={a.skill} style={{ background: hot ? "rgba(229,72,107,.10)" : undefined }}>
                            <td className="border-2 border-ink/30 p-2 font-bold">{a.skill}</td>
                            <td className="border-2 border-ink/30 p-2">
                              <div className="flex items-center gap-2">
                                <div className="h-3 flex-1 overflow-hidden rounded-full border border-ink/40 bg-paper-deep">
                                  <div
                                    className="h-full"
                                    style={{
                                      width: `${a.mastery}%`,
                                      background: hot ? "#e5486b" : a.mastery < 85 ? "#ff6b35" : "#2e9e5b",
                                    }}
                                  />
                                </div>
                                <span className="font-display text-sm font-extrabold">{ar(a.mastery)}٪</span>
                              </div>
                            </td>
                            <td className="border-2 border-ink/30 p-2 text-sm">
                              <strong className={hot ? "text-rose" : ""}>{a.action}</strong>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  متوسط الإتقان في المؤشرات <strong className="text-ink">{ar(AVERAGE)}٪</strong>. يُوجَّه الوقت الأكبر إلى
                  ترتيب الأحداث، ثم المقارنة والاستنتاج والأضداد. يبدأ التنفيذ بفحص قصير (اليوم 1) لتحديد الطالبات
                  المحتاجات إلى دعم في كل مهارة.
                </p>
              </PaperCard>

              <div className="grid gap-4 md:grid-cols-2">
                <PaperCard tape="#0e8f96">
                  <SectionTitle kicker="بنهاية الأسبوعين" title="المستهدفات" color="#0e8f96" />
                  <ul className="space-y-2 text-sm leading-7">
                    {targets.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Star size={18} />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </PaperCard>
                <PaperCard tape="#2e9e5b">
                  <SectionTitle kicker="القرار" title="متابعة التقدم واتخاذ القرار" color="#2e9e5b" />
                  <ul className="space-y-3">
                    {decisionRules.map((d) => (
                      <li key={d.rule} className="rounded-xl border-2 p-3" style={{ borderColor: d.color, background: `${d.color}12` }}>
                        <p className="font-display font-extrabold" style={{ color: d.color }}>
                          {d.rule}
                        </p>
                        <p className="text-sm leading-6">{d.cond}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-6 text-ink-soft">
                    لا يُعتمد على مجموع ورقة العمل 9 وحده؛ تُراجع نتيجة كل مهارة مع تذاكر الخروج وأوراق الأسبوعين.
                  </p>
                </PaperCard>
              </div>

              {/* سجل الصف */}
              <PaperCard tape="#ffc53d">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <SectionTitle kicker="قبلي / بعدي" title="سجل الطالبات" color="#ffc53d" />
                  <span className="mr-auto flex gap-2">
                    <Btn color="#0e8f96" onClick={addRow}>
                      + إضافة طالبة
                    </Btn>
                    <Btn
                      color="#fffdf8"
                      textColor="#16324f"
                      onClick={() => {
                        setRows(DEMO);
                        setMsg("تم تحميل صف تجريبي لتجربة اللوحة.");
                      }}
                    >
                      صف تجريبي
                    </Btn>
                  </span>
                </div>

                {rows.length === 0 ? (
                  <div className="rounded-xl border-2 border-dashed border-ink/30 p-8 text-center">
                    <p className="font-display mb-2 text-lg font-extrabold">السجل فارغ</p>
                    <p className="mb-4 text-sm text-ink-soft">
                      ابدئي بفحص اليوم الأول، ثم أضيفي اسم كل طالبة ونتائجها القبلية والبعدية في المهارات الثلاث
                      المستهدفة.
                    </p>
                    <Btn color="#ffc53d" textColor="#16324f" onClick={() => setRows(DEMO)}>
                      تحميل صف تجريبي
                    </Btn>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] border-collapse text-center">
                      <thead>
                        <tr className="bg-paper-deep">
                          <th className="border-2 border-ink/30 p-2 font-display">اسم الطالبة</th>
                          {TRACK.map((t) => (
                            <th key={t.id} className="border-2 border-ink/30 p-2 font-display" colSpan={2}>
                              {t.label}
                            </th>
                          ))}
                          <th className="border-2 border-ink/30 p-2 font-display">المهارة التالية للدعم</th>
                          <th className="border-2 border-ink/30 p-2 font-display no-print" />
                        </tr>
                        <tr className="bg-sun/25">
                          <td className="border-2 border-ink/30 p-1" />
                          {TRACK.map((t) => (
                            <>
                              <td key={t.id + "a"} className="border-2 border-ink/30 p-1 text-xs font-bold">قبلي</td>
                              <td key={t.id + "b"} className="border-2 border-ink/30 p-1 text-xs font-bold">بعدي</td>
                            </>
                          ))}
                          <td className="border-2 border-ink/30 p-1" />
                          <td className="border-2 border-ink/30 p-1 no-print" />
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => {
                          const improved = TRACK.map((t) => (r.post[t.id] ?? 0) - (r.pre[t.id] ?? 0));
                          return (
                            <tr key={r.id}>
                              <td className="border-2 border-ink/30 p-1">
                                <input
                                  value={r.name}
                                  placeholder="اسم الطالبة"
                                  onChange={(e) => patchRow(r.id, { name: e.target.value })}
                                  className="w-full min-w-24 rounded-md border-2 border-transparent bg-transparent px-2 py-1 text-center font-display font-bold hover:border-ink/30 focus:border-teal focus:outline-none"
                                />
                              </td>
                              {TRACK.map((t) => (
                                <>
                                  <td key={t.id + "pre"} className="border-2 border-ink/30 p-1">
                                    <NumberCell
                                      value={r.pre[t.id] ?? 0}
                                      onChange={(v) => patchRow(r.id, { pre: { ...r.pre, [t.id]: v } })}
                                    />
                                  </td>
                                  <td key={t.id + "post"} className="border-2 border-ink/30 p-1" style={{ background: "rgba(46,158,91,.08)" }}>
                                    <NumberCell
                                      value={r.post[t.id] ?? 0}
                                      onChange={(v) => patchRow(r.id, { post: { ...r.post, [t.id]: v } })}
                                      green
                                    />
                                  </td>
                                </>
                              ))}
                              <td className="border-2 border-ink/30 p-1 text-sm">
                                {improved.some((d) => d >= 15) ? (
                                  <span className="font-bold text-leaf">تقدّم جيد – للتثبيت</span>
                                ) : (r.post.order ?? 0) < 80 ? (
                                  <span className="font-bold text-rose">تدريب موجه: ترتيب الأحداث</span>
                                ) : (
                                  <span className="font-bold text-teal">إثراء</span>
                                )}
                              </td>
                              <td className="border-2 border-ink/30 p-1 no-print">
                                <button
                                  onClick={() => setRows(rows.filter((x) => x.id !== r.id))}
                                  className="rounded-full border-2 border-ink px-2 py-0.5 text-xs font-bold hover:bg-rose/20"
                                >
                                  حذف
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="bg-teal/10 font-display font-extrabold">
                          <td className="border-2 border-ink/30 p-2">متوسط الصف</td>
                          <td className="border-2 border-ink/30 p-2" colSpan={TRACK.length * 2}>
                            قبلي {ar(avg("pre"))}٪ ← بعدي {ar(avg("post"))}٪
                          </td>
                          <td className="border-2 border-ink/30 p-2" colSpan={2} />
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                )}
                {msg && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 rounded-lg bg-leaf/15 p-2 text-sm font-bold text-leaf"
                  >
                    {msg}
                  </motion.p>
                )}
              </PaperCard>
            </div>
          )}

          {tab === "plan" && (
            <div className="space-y-5">
              <SectionTitle kicker="عشرة أيام" title="الخطة الزمنية للتنفيذ" color="#ffc53d" />
              <div className="space-y-3">
                {days.map((d) => (
                  <PaperCard key={d.n} tape={d.n % 2 ? "#ffc53d" : "#0e8f96"} className="p-4">
                    <div className="flex flex-wrap items-start gap-3">
                      <NumBadge n={d.n} color={app.daysDone.includes(d.n) ? "#2e9e5b" : "#ffc53d"} size={44} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-extrabold">{d.skill}</h3>
                          {app.daysDone.includes(d.n) && <Stamp text="منجز" />}
                        </div>
                        <p className="text-sm leading-7">{d.activity}</p>
                        <div className="mt-2 grid gap-2 text-xs sm:grid-cols-3">
                          <p className="rounded-lg bg-teal/10 p-2">
                            <strong className="font-display">الفيديو: </strong>
                            {d.video}
                          </p>
                          <p className="rounded-lg bg-grape/10 p-2">
                            <strong className="font-display">الورقة: </strong>
                            {d.worksheet}
                          </p>
                          <p className="rounded-lg bg-leaf/10 p-2">
                            <strong className="font-display">التحقق: </strong>
                            {d.objective}
                          </p>
                        </div>
                      </div>
                    </div>
                  </PaperCard>
                ))}
              </div>
              <PaperCard tape="#e5486b">
                <p className="font-display mb-2 font-extrabold text-rose">تذكير يومي قصير</p>
                <p className="text-sm leading-7">
                  خصّصي 5 دقائق في حصة القراءة لاسترجاع مهارة سابقة، مثل ترتيب ثلاثة أحداث أو اختيار ضد كلمة من نص
                  الدرس.
                </p>
              </PaperCard>
            </div>
          )}

          {tab === "keys" && (
            <div className="space-y-5">
              <SectionTitle kicker="قابلة للطباعة" title="أوراق العمل التسع + مفتاح الإجابة" color="#7b5ea7" />
              <Worksheets showKeys />
              <div className="no-print grid gap-3 sm:grid-cols-2">
                {answerKeys.map((k) => (
                  <div key={k.sheet} className="rounded-xl border-2 border-ink/20 bg-paper/70 p-3 text-sm">
                    <p className="font-display font-extrabold text-leaf">{k.sheet}</p>
                    <p className="text-ink-soft">{k.lines.length} إجابة في المفتاح</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "videos" && (
            <div className="space-y-5">
              <SectionTitle kicker="عين دروس" title="روابط البحث الموجّهة" color="#e5486b" />
              <div className="rounded-xl border-2 border-rose/50 bg-rose/10 p-4 text-sm leading-7">
                <strong className="font-display">تنبيه: </strong>
                الروابط تفتح نتائج بحث في يوتيوب باسم «قناة عين/عين دروس» والمهارة، وليست روابط فيديوهات مفردة تم
                التحقق منها. اختاري مقطعًا من القناة الرسمية المناسب للصف الثالث والدرس الجاري.
              </div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {videoLinks.map((v, i) => (
                  <li key={v.skill} className="paper-card p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <NumBadge n={i + 1} color="#e5486b" size={34} />
                      <p className="font-display font-extrabold">{v.skill}</p>
                    </div>
                    <p className="text-sm leading-6 text-ink-soft">{v.tip}</p>
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display mt-2 inline-block rounded-full border-2 border-ink bg-sun/40 px-3 py-1 text-sm font-bold hover:bg-sun"
                    >
                      افتحي نتائج البحث ↗
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {tab === "setup" && (
            <div className="space-y-5">
              <SectionTitle kicker="بياناتك" title="التصدير والاستيراد والنشر" color="#2e9e5b" />
              <PaperCard tape="#2e9e5b">
                <ul className="space-y-2 text-sm leading-7">
                  <li>• تُحفظ بيانات الطالبة وسجلّ الصف في متصفح الجهاز (localStorage) — لا خادم ولا قاعدة بيانات.</li>
                  <li>• للنشر: ارفعي مجلد المشروع إلى GitHub، ثم اربطيه بـ Netlify (Build command: npm run build، Publish directory: dist).</li>
                  <li>• لحفظ النتائج على الإنترنت: صدّري ملف JSON وارفعيه في المستودع، أو استخدمي نماذج Netlify Forms.</li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="langati-treatment-plan.zip"
                    download="langati-treatment-plan.zip"
                    className="btn-kid inline-block px-5 py-2.5 font-display text-base font-bold"
                    style={{ background: "#16324f", color: "#fffdf8" }}
                  >
                    تنزيل الكود المضغوط (ZIP)
                  </a>
                  <Btn color="#2e9e5b" onClick={exportJson}>
                    تصدير سجل التقدم (JSON)
                  </Btn>
                  <label className="btn-kid inline-flex cursor-pointer items-center px-5 py-2.5 text-base font-bold" style={{ background: "#fffdf8", color: "#16324f" }}>
                    استيراد ملف
                    <input
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])}
                    />
                  </label>
                  <Btn
                    color="#e5486b"
                    onClick={() => {
                      setState({ attempts: [], daysDone: [] });
                      setMsg("تم مسح سجل الطالبة (أُبقي سجل الصف).");
                    }}
                  >
                    مسح سجل الطالبة
                  </Btn>
                </div>
                {msg && <p className="mt-3 rounded-lg bg-leaf/15 p-2 text-sm font-bold text-leaf">{msg}</p>}
              </PaperCard>

              <PaperCard tape="#ffc53d">
                <SectionTitle kicker="روتين الجلسة" title="25–30 دقيقة" color="#ffc53d" />
                <Meter label="نصيب الفيديو (5–7 دقائق)" value={23} color="#0e8f96" />
                <div className="mt-3 space-y-2">
                  <Meter label="ورقة العمل والتدريب (10–12 دقيقة)" value={40} color="#ff6b35" />
                  <Meter label="الاسترجاع والنمذجة والتذكرة (11 دقيقة)" value={37} color="#7b5ea7" />
                </div>
              </PaperCard>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function NumberCell({ value, onChange, green }: { value: number; onChange: (v: number) => void; green?: boolean }) {
  return (
    <input
      type="number"
      min={0}
      max={100}
      value={value}
      onChange={(e) => onChange(Math.max(0, Math.min(100, Number(e.target.value))))}
      className={`w-16 rounded-md border-2 border-transparent bg-transparent px-1 py-1 text-center font-display font-bold hover:border-ink/30 focus:border-teal focus:outline-none ${
        green ? "text-leaf" : ""
      }`}
    />
  );
}
