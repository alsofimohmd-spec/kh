import { useState } from "react";
import { motion } from "framer-motion";
import { setState, useApp } from "./store";
import { Btn, Logo, Star } from "./ui";
import StudentApp from "./StudentApp";
import TeacherApp from "./TeacherApp";
import { IMG } from "./assets";

const AVATARS = ["#0e8f96", "#ff6b35", "#7b5ea7", "#2e9e5b", "#e5486b", "#ffc53d"];
const TEACHER_CODE = "1448";

export default function App() {
  const app = useApp();

  if (app.role === "student" && app.student) {
    return (
      <StudentApp
        onLogout={() => setState({ role: null, student: null })}
      />
    );
  }
  if (app.role === "teacher") return <TeacherApp onLogout={() => setState({ role: null })} />;
  return <Gate />;
}

function Gate() {
  const [who, setWho] = useState<"none" | "student" | "teacher">("none");
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(0);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");

  const enterStudent = () => {
    if (name.trim().length < 2) {
      setErr("اكتبي اسمك أولًا (حرفين على الأقل).");
      return;
    }
    setState({ role: "student", student: { name: name.trim(), avatar } });
  };

  const enterTeacher = () => {
    if (code.trim() !== TEACHER_CODE) {
      setErr("كلمة المرور غير صحيحة.");
      return;
    }
    setState({ role: "teacher" });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.paper} alt="" className="h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/85 via-paper/70 to-paper" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8">
        <header className="flex items-center gap-3">
          <Logo size={52} />
          <div>
            <h1 className="font-display text-2xl leading-7 font-extrabold sm:text-3xl">
              دفتر الخطة العلاجية المكثفة
            </h1>
            <p className="text-sm text-ink-soft sm:text-base">
              لغتي • الصف الثالث الابتدائي • مهارات القراءة • أسبوعان – عشرة أيام دراسية
            </p>
          </div>
        </header>

        <div className="my-6 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-ink-soft">
          <span className="h-px flex-1 bg-ink/25" />
          اختاري حسابك
          <span className="h-px flex-1 bg-ink/25" />
        </div>

        {who === "none" && (
          <div className="grid gap-5 md:grid-cols-2">
            <DoorCard
              title="حساب الطالبة"
              sub="أنشطة تفاعلية، خريطة الطريق العشرة، أوراق عمل، ونجوم عند كل إجابة صحيحة."
              img={IMG.garden}
              imgAlt="طالبتان تجمعان النفايات في حديقة المدرسة"
              color="#0e8f96"
              onClick={() => setWho("student")}
              cta="ادخلي كطالبة"
            />
            <DoorCard
              title="حساب المعلمة"
              sub="لوحة النتائج القبلية والبعدية، الخطة الزمنية، أوراق العمل ومفاتيح الإجابة، وروابط عين."
              img={IMG.library}
              imgAlt="مكتبة المدرسة"
              color="#ff6b35"
              onClick={() => setWho("teacher")}
              cta="ادخلي كمعلمة"
            />
          </div>
        )}

        {who === "student" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto w-full max-w-lg"
          >
            <div className="paper-card p-6" style={{ borderTop: "8px solid #0e8f96" }}>
              <h2 className="font-display text-xl font-extrabold">بطاقة الطالبة</h2>
              <p className="mb-4 text-sm text-ink-soft">يُحفظ حسابك في هذا الجهاز فقط.</p>

              <label className="font-display mb-1 block text-sm font-bold" htmlFor="sname">
                الاسم
              </label>
              <input
                id="sname"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErr("");
                }}
                onKeyDown={(e) => e.key === "Enter" && enterStudent()}
                placeholder="مثال: نورة"
                className="mb-4 w-full rounded-xl border-[3px] border-ink bg-paper/70 px-4 py-2.5 font-display text-lg font-bold focus:outline-none focus:ring-4 focus:ring-sun/60"
              />

              <p className="font-display mb-2 text-sm font-bold">اختاري رمزك</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {AVATARS.map((c, i) => (
                  <button
                    key={c}
                    onClick={() => setAvatar(i)}
                    aria-label={`رمز ${i + 1}`}
                    className={`h-11 w-11 rounded-full border-[3px] border-ink transition-transform ${
                      avatar === i ? "scale-110 shadow-[0_4px_0_#16324f]" : "opacity-70"
                    }`}
                    style={{ background: c }}
                  />
                ))}
              </div>

              {err && <p className="mb-3 rounded-lg bg-rose/15 p-2 text-sm font-bold text-rose">{err}</p>}

              <div className="flex flex-wrap gap-3">
                <Btn color="#0e8f96" onClick={enterStudent}>
                  افتحي دفترك
                </Btn>
                <Btn color="#fffdf8" textColor="#16324f" onClick={() => setWho("none")}>
                  رجوع
                </Btn>
              </div>
            </div>
          </motion.div>
        )}

        {who === "teacher" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto w-full max-w-lg"
          >
            <div className="paper-card p-6" style={{ borderTop: "8px solid #ff6b35" }}>
              <h2 className="font-display text-xl font-extrabold">دخول المعلمة</h2>
              <p className="mb-4 text-sm text-ink-soft">كلمة مرور بسيطة لعرض لوحة الصف.</p>

              <label className="font-display mb-1 block text-sm font-bold" htmlFor="code">
                كلمة المرور
              </label>
              <input
                id="code"
                type="password"
                inputMode="numeric"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setErr("");
                }}
                onKeyDown={(e) => e.key === "Enter" && enterTeacher()}
                placeholder="••••"
                className="mb-2 w-full rounded-xl border-[3px] border-ink bg-paper/70 px-4 py-2.5 text-center font-display text-lg font-bold tracking-[0.5em] focus:outline-none focus:ring-4 focus:ring-sun/60"
              />
              <p className="mb-4 text-xs text-ink-soft">
                كلمة المرور التجريبية: <strong className="text-ink">1448</strong> (يمكن تغييرها من ملف الكود).
              </p>

              {err && <p className="mb-3 rounded-lg bg-rose/15 p-2 text-sm font-bold text-rose">{err}</p>}

              <div className="flex flex-wrap gap-3">
                <Btn color="#ff6b35" onClick={enterTeacher}>
                  افتحي اللوحة
                </Btn>
                <Btn color="#fffdf8" textColor="#16324f" onClick={() => setWho("none")}>
                  رجوع
                </Btn>
              </div>
            </div>
          </motion.div>
        )}

        <footer className="mt-auto pt-8 text-center text-xs leading-6 text-ink-soft">
          مبنية على: تحليل المؤشرات المرفق، وكتاب لغتي للصف الثالث المعتمد لعام 1448هـ، ودروس قناة عين التعليمية/
          عين دروس.
          <br />
          <span className="inline-flex items-center gap-1">
            <Star size={14} /> نصوص الأنشطة من إعداد الخطة وليست اقتباسًا من الكتاب؛ يُفضّل ربطها بنص الوحدة المعتمدة.
          </span>
        </footer>
      </div>
    </div>
  );
}

function DoorCard({
  title,
  sub,
  img,
  imgAlt,
  color,
  onClick,
  cta,
}: {
  title: string;
  sub: string;
  img: string;
  imgAlt: string;
  color: string;
  onClick: () => void;
  cta: string;
}) {
  return (
    <motion.button
      whileHover={{ y: -6, rotate: -0.5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="paper-card group overflow-hidden text-right"
      style={{ borderTop: `10px solid ${color}` }}
    >
      <div className="relative h-44 overflow-hidden">
        <img src={img} alt={imgAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/25 to-transparent" />
      </div>
      <div className="p-5">
        <h2 className="font-display text-2xl font-extrabold" style={{ color }}>
          {title}
        </h2>
        <p className="mt-1 text-sm leading-7 text-ink-soft">{sub}</p>
        <span
          className="btn-kid mt-4 inline-block px-5 py-2.5 font-display text-base font-bold"
          style={{ background: color, color: color === "#ffc53d" ? "#16324f" : "#fffdf8" }}
        >
          {cta}
        </span>
      </div>
    </motion.button>
  );
}
