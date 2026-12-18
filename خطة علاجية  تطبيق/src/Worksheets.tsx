import { useState } from "react";
import { TEXT_A, TEXT_B, TEXT_C, answerKeys, ar } from "./data";
import { Btn, NumBadge, PaperCard, SectionTitle, Stamp } from "./ui";

function Blank({ w = 46 }: { w?: number }) {
  return <span className="inline-block border-b-2 border-dotted border-ink/50" style={{ width: `${w}%` }} />;
}

function Q({ n, children, marks }: { n?: number; children: React.ReactNode; marks?: string }) {
  return (
    <li className="mb-3 text-base leading-8">
      {n !== undefined && <span className="font-display font-extrabold text-teal">{ar(n)}. </span>}
      {children}
      {marks && <span className="mr-2 text-xs font-bold text-ink-soft">({marks})</span>}
      <div className="mt-1">
        <Blank />
      </div>
    </li>
  );
}

function SheetHead({ n, title, goal }: { n: number | string; title: string; goal: string }) {
  return (
    <header className="mb-4 flex items-start gap-3 border-b-2 border-dashed border-ink/25 pb-3">
      <NumBadge n={n} color="#ffc53d" />
      <div>
        <h3 className="font-display text-xl font-extrabold sm:text-2xl">{title}</h3>
        <p className="text-sm text-ink-soft">الهدف: {goal}</p>
      </div>
    </header>
  );
}

const olStyle = "list-none space-y-1";
const bubble = "font-display ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink text-xs font-bold";

export default function Worksheets({ showKeys }: { showKeys: boolean }) {
  const [openKey, setOpenKey] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-center gap-3">
        <Btn color="#16324f" onClick={() => window.print()}>
          طباعة أوراق العمل
        </Btn>
        {!showKeys && (
          <Btn
            color={openKey === -1 ? "#2e9e5b" : "#fffdf8"}
            textColor={openKey === -1 ? "#fffdf8" : "#16324f"}
            onClick={() => setOpenKey(openKey === -1 ? null : -1)}
          >
            {openKey === -1 ? "إخفاء مفتاح الإجابة" : "إظهار مفتاح الإجابة"}
          </Btn>
        )}
        <p className="text-xs text-ink-soft">النص التدريبي (أ) من إعداد الخطة، ويمكن استبداله بنص الوحدة المقررة.</p>
      </div>

      {/* النص التدريبي */}
      <PaperCard tape="#0e8f96" tilt={-0.3}>
        <SectionTitle kicker="نص التدريب" title="النص التدريبي (أ)" />
        <p className="rule-lines notebook-margin rounded-lg bg-paper/60 p-4 text-lg leading-[28px]">{TEXT_A}</p>
        <p className="mt-4 rounded-lg border-2 border-ink/20 bg-sun/15 p-3 text-base leading-7">
          <strong className="font-display">نص إضافي:</strong> {TEXT_B}
        </p>
      </PaperCard>

      {/* ورقة 1 */}
      <PaperCard tape="#ff6b35" tilt={0.25}>
        <SheetHead n={1} title="ترتيب أحداث النص" goal="ترتيب 4 أحداث بمساندة الصور" />
        <p className="font-display mb-2 font-bold">أ. اكتبي الأرقام من 1 إلى 7 حسب ترتيب الأحداث في النص:</p>
        <ul className={olStyle}>
          {[
            "رأت مها الأكياس قرب الأرجوحة.",
            "سقيتا شتلات الحديقة.",
            "وصلت مها إلى الحديقة.",
            "اقترحت مها وضع لوحة.",
            "أخبرت مها زميلتها ليان.",
            "أحضرت ليان قفازين وكيسًا.",
            "جمعتا الأكياس وفرزتا النفايات.",
          ].map((t) => (
            <li key={t} className="text-base leading-8">
              <span className="font-display ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-ink text-xs font-bold">
                ( )
              </span>
              {t}
            </li>
          ))}
        </ul>
        <p className="font-display mt-4 mb-2 font-bold">ب. أكملي:</p>
        <ul className={olStyle}>
          {["في البداية:", "ثم:", "بعد ذلك:", "في النهاية:"].map((l) => (
            <li key={l} className="flex items-end gap-2 text-base">
              <span className="font-display font-bold">{l}</span>
              <span className="flex-1 border-b-2 border-dotted border-ink/50" />
            </li>
          ))}
        </ul>
        <p className="font-display mt-4 mb-1 font-bold">ج. ما العمل الذي يجب أن يسبق جمع النفايات؟ ولماذا؟</p>
        <Blank />
      </PaperCard>

      {/* ورقة 2 */}
      <PaperCard tape="#2e9e5b" tilt={-0.2}>
        <SheetHead n={2} title="ترتيب أحداث جديدة" goal="ترتيب الأحداث وذكر قرينة زمنية" />
        <p className="rule-lines rounded-lg bg-paper/60 p-4 text-lg leading-[28px]">{TEXT_B}</p>
        <p className="font-display mt-4 mb-2 font-bold">أ. رتبي الأحداث:</p>
        <ul className={olStyle}>
          {[
            "سقت لمى النبتة.",
            "لاحظت في اليوم التالي أن الأوراق صارت نضرة.",
            "رأت نبتة صغيرة أوراقها ذابلة.",
            "ملأت الإبريق بالماء.",
            "خرجت إلى الفناء بعد المطر.",
            "نقلت النبتة إلى مكان تصله الشمس.",
          ].map((t) => (
            <li key={t} className="text-base leading-8">
              <span className="font-display ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-ink text-xs font-bold">
                ( )
              </span>
              {t}
            </li>
          ))}
        </ul>
        <Q>ما الحدث الذي وقع قبل سقي النبتة؟</Q>
        <Q>أعيدي سرد القصة في جملتين مستخدمة: «ثم» و«في اليوم التالي».</Q>
      </PaperCard>

      {/* ورقة 3 */}
      <PaperCard tape="#e5486b" tilt={0.3}>
        <SheetHead n={3} title="أضداد المفردات" goal="4 إجابات صحيحة من 5" />
        <p className="font-display mb-2 font-bold">أ. صلي كل كلمة بضدها:</p>
        <table className="mb-4 w-full border-collapse text-center">
          <thead>
            <tr className="bg-teal/15">
              <th className="border-2 border-ink/40 p-2 font-display">الكلمة</th>
              <th className="border-2 border-ink/40 p-2 font-display">ضدها</th>
            </tr>
          </thead>
          <tbody>
            {["نظيف", "قريب", "صغير", "مبكر", "نشيط"].map((w) => (
              <tr key={w}>
                <td className="border-2 border-ink/40 p-2 font-display font-bold">{w}</td>
                <td className="border-2 border-ink/40 p-2">&nbsp;</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="font-display mb-2 font-bold">ب. أكملي بالضد المناسب:</p>
        <ol className={olStyle}>
          {[
            "وصلت الطالبة مبكرًا، وضد مبكر:",
            "الحديقة نظيفة، وضد نظيفة:",
            "الشتلة صغيرة، وضد صغيرة:",
            "الفصل قريب من المكتبة، وضد قريب:",
          ].map((t, i) => (
            <li key={t} className="text-base leading-9">
              <span className="font-display font-extrabold text-teal">{ar(i + 1)}. </span>
              {t} <Blank w={30} />
            </li>
          ))}
        </ol>
        <Q>ج. اختاري زوجًا من الأضداد واكتبي جملة:</Q>
      </PaperCard>

      {/* ورقة 4 */}
      <PaperCard tape="#16324f" tilt={-0.25}>
        <SheetHead n={4} title="المقارنة بين الشخصيتين" goal="ذكر وجه شبه ووجه اختلاف" />
        <table className="w-full border-collapse text-center">
          <thead>
            <tr className="bg-sun/30">
              <th className="border-2 border-ink/40 p-2 font-display">وجه المقارنة</th>
              <th className="border-2 border-ink/40 p-2 font-display">مها</th>
              <th className="border-2 border-ink/40 p-2 font-display">ليان</th>
            </tr>
          </thead>
          <tbody>
            {["ماذا فعلت في بداية الموقف؟", "ماذا فعلت لمساعدة الحديقة؟"].map((r) => (
              <tr key={r}>
                <td className="border-2 border-ink/40 p-2 text-sm font-bold">{r}</td>
                <td className="border-2 border-ink/40 p-2 h-12" />
                <td className="border-2 border-ink/40 p-2 h-12" />
              </tr>
            ))}
            <tr>
              <td className="border-2 border-ink/40 p-2 text-sm font-bold">عمل قامت به الطالبتان معًا</td>
              <td className="border-2 border-ink/40 p-2 h-12" colSpan={2} />
            </tr>
          </tbody>
        </table>
        <ol className="mt-4">
          <Q n={1}>ما وجه الشبه بين مها وليان؟</Q>
          <Q n={2}>ما وجه الاختلاف بين ما فعلته كل واحدة؟</Q>
        </ol>
      </PaperCard>

      {/* ورقة 5 */}
      <PaperCard tape="#0e8f96" tilt={0.2}>
        <SheetHead n={5} title="الاستنتاج مع الدليل" goal="استنتاج مناسب مدعوم بدليل" />
        <ol className="space-y-4">
          <li>
            <p className="font-display font-bold">1. ماذا تستنتجين عن مها وليان؟</p>
            <div className="mt-2 space-y-2">
              {[
                "لا تهتمان بالحديقة.",
                "متعاونتان وحريصتان على نظافة المكان.",
                "لا تحبان العمل الجماعي.",
              ].map((o) => (
                <label key={o} className="flex items-center gap-2 text-base">
                  <span className={bubble}>☐</span>
                  {o}
                </label>
              ))}
            </div>
          </li>
          <Q n={2}>اكتبي دليلًا من النص يؤيد إجابتك:</Q>
          <Q n={3}>لماذا اقترحت مها وضع لوحة؟</Q>
          <Q n={4}>ماذا قد يحدث لو لم تُجمع الأكياس من الحديقة؟</Q>
        </ol>
      </PaperCard>

      {/* ورقة 6 */}
      <PaperCard tape="#7b5ea7" tilt={-0.3}>
        <SheetHead n={6} title="معاني المفردات ودلالة الكلمة في السياق" goal="تفسير 4 كلمات من 5" />
        <ol className="space-y-4">
          {[
            { q: "معنى كلمة «شتلات» هو:", opts: ["نباتات صغيرة", "أدوات تنظيف", "أشجار كبيرة"] },
            { q: "معنى كلمة «اقترحت» هو:", opts: ["قدّمت فكرة", "نسيت أمرًا", "غادرت المكان"] },
            {
              q: "معنى كلمة «فرزتا» في: «فرزتا النفايات في الحاويات المناسبة»:",
              opts: ["فصلتا الأنواع وصنفتاها", "أخفت النفايات", "نقلتاها إلى المنزل"],
            },
          ].map((item, i) => (
            <li key={item.q}>
              <p className="font-display font-bold">{ar(i + 1)}. {item.q}</p>
              <div className="mt-1 space-y-1">
                {item.opts.map((o) => (
                  <label key={o} className="flex items-center gap-2 text-base">
                    <span className={bubble}>☐</span>
                    {o}
                  </label>
                ))}
              </div>
            </li>
          ))}
          <Q n={4}>ما القرينة التي ساعدتك على معرفة معنى «فرزتا»؟</Q>
          <Q n={5}>استخدمي كلمة «شتلات» أو «اقترحت» في جملة من إنشائك:</Q>
        </ol>
      </PaperCard>

      {/* ورقة 7 */}
      <PaperCard tape="#ff6b35" tilt={0.25}>
        <SheetHead n={7} title="أقسام الكلمة وتعليل الأحداث" goal="تصنيف الكلمات وإعطاء سبب مناسب" />
        <p className="font-display mb-2 font-bold">أ. صنفي الكلمات: مها – الحديقة – وصلت – جمعتا – في – ثم</p>
        <table className="mb-4 w-full border-collapse text-center">
          <thead>
            <tr className="bg-leaf/15">
              <th className="border-2 border-ink/40 p-2 font-display">اسم</th>
              <th className="border-2 border-ink/40 p-2 font-display">فعل</th>
              <th className="border-2 border-ink/40 p-2 font-display">حرف</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1].map((r) => (
              <tr key={r}>
                <td className="border-2 border-ink/40 h-12" />
                <td className="border-2 border-ink/40 h-12" />
                <td className="border-2 border-ink/40 h-12" />
              </tr>
            ))}
          </tbody>
        </table>
        <p className="font-display mb-2 font-bold">ب. أجيبي:</p>
        <ol>
          <Q n={1}>لماذا شكرت المعلمة الطالبتين؟</Q>
          <Q n={2}>لماذا أحضرت ليان قفازين؟</Q>
        </ol>
        <p className="text-base leading-8">
          <span className="font-display font-bold">3. أكملي:</span> حافظت الطالبتان على نظافة الحديقة، لذلك{" "}
          <Blank w={45} />
        </p>
      </PaperCard>

      {/* ورقة 8 */}
      <PaperCard tape="#ffc53d" tilt={-0.2}>
        <SheetHead n={8} title="اقتراح حلول من النص" goal="اقتراح حل مناسب مع تعليله" />
        <ol>
          <Q n={1}>ما المشكلة التي ظهرت في الحديقة؟</Q>
          <Q n={2}>ما الحل الذي نفّذته مها وليان؟</Q>
          <Q n={3}>ما الحل الإضافي الذي اقترحته مها؟</Q>
          <Q n={4}>اقترحي حلًا آخر للمحافظة على نظافة الحديقة:</Q>
          <Q n={5}>أي الحلول ترينّه أسهل تطبيقًا؟ ولماذا؟</Q>
        </ol>
      </PaperCard>

      {/* ورقة 9 */}
      <PaperCard tape="#e5486b" tilt={0.3}>
        <SheetHead n={9} title="التقويم البعدي المدمج" goal="قياس الإتقان بنص جديد ومقارنته بالفحص القبلي" />
        <p className="rule-lines rounded-lg bg-paper/60 p-4 text-lg leading-[28px]">{TEXT_C}</p>
        <ol className="mt-4 space-y-3">
          <Q n={1} marks="3 درجات">
            صنفي الكلمات: <strong>مكتبة – رتبتا – في</strong> إلى اسم أو فعل أو حرف.
          </Q>
          <Q n={2} marks="درجتان">
            ما معنى: <strong>ممزقًا</strong>؟ ومعنى <strong>الرفوف</strong>؟
          </Q>
          <Q n={3} marks="درجة">
            ما القرينة في النص التي تساعد على فهم كلمة <strong>ممزقًا</strong>؟
          </Q>
          <Q n={4} marks="درجتان">
            اكتبي ضد: <strong>جديد</strong> __________ ، و<strong>قرب</strong> __________.
          </Q>
        </ol>
        <p className="font-display mt-3 mb-2 font-bold">5. رتبي الأحداث من 1 إلى 6: (6 درجات)</p>
        <ul className={olStyle}>
          {[
            "أعطت الأمينة الكتاب غلافًا جديدًا.",
            "دخلت ريم وهدى المكتبة.",
            "اقترحت هدى وضع صندوق للكتب المستعارة.",
            "رفعت هدى الكتب ورتبتها.",
            "وجدت ريم كتابًا ممزقًا وأخبرت الأمينة.",
            "لاحظت ريم كتبًا على الأرض وأخبرت هدى.",
          ].map((t) => (
            <li key={t} className="text-base leading-8">
              <span className="font-display ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-ink text-xs font-bold">
                ( )
              </span>
              {t}
            </li>
          ))}
        </ul>
        <ol className="mt-3" start={6}>
          <Q n={6} marks="درجة">
            لماذا شكرت الأمينة الطالبتين؟
          </Q>
          <Q n={7} marks="درجتان">
            قارني بين دور ريم ودور هدى، ثم استنتجي صفة مشتركة مع ذكر دليل.
          </Q>
          <Q n={8} marks="درجتان">
            ما المشكلة التي ظهرت؟ وما الحل الوارد في النص؟ اقترحي حلًا إضافيًا.
          </Q>
        </ol>
      </PaperCard>

      {/* مفتاح الإجابة */}
      {(showKeys || openKey === -1) && (
        <PaperCard tape="#2e9e5b" className="bg-leaf/5">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <Stamp text="مفتاح الإجابة" />
            <p className="text-sm text-ink-soft">للمعلمة – يُخفى عن الطالبة عند الطباعة إلا إذا اختارتِ إظهاره.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {answerKeys.map((k) => (
              <section key={k.sheet} className="rounded-xl border-2 border-ink/20 bg-paper/70 p-3">
                <h4 className="font-display mb-1 font-extrabold text-leaf">{k.sheet}</h4>
                <ul className="space-y-1 text-sm leading-6">
                  {k.lines.map((l) => (
                    <li key={l} className="border-b border-dotted border-ink/20 pb-1">
                      {l}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </PaperCard>
      )}
    </div>
  );
}
