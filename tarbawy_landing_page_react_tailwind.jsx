import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Landing page React component (RTL) - Tailwind CSS
// Features added per request:
// - عروض أسعار للمواد: 1، 10، 100، 1000 جنيه
// - زر شراء يفتح محادثة واتساب مع رسالة مهيأة
// - استبدال الصور بأيقونات SVG ترمز للأنشطة
// - شعار متحرك من اليمين إلى المنتصف
// - رسالة ترحيبية تظهر 3 ثوانٍ ثم تختفي
// - نموذج تسجيل جديد (طالب / معلم) داخل مودال

export default function TarbawyLanding() {
  const [selectedPrice, setSelectedPrice] = useState(10);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [userType, setUserType] = useState("student");
  const [form, setForm] = useState({ name: "", level: "", subjects: [] });

  useEffect(() => {
    const t = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(t);
  }, []);

  const prices = [1, 10, 100, 1000];
  const whatsappNumber = "201007319650"; // international format without +

  function buyNow() {
    const text = `أريد شراء المواد التعليمية - السعر: ${selectedPrice} ج - من منصة تربوي`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  function submitForm(e) {
    e.preventDefault();
    // here you can integrate API or localStorage
    alert(`${userType === "student" ? "تم تسجيل الطالب" : "تم تسجيل المعلم"}: ${form.name}`);
    setForm({ name: "", level: "", subjects: [] });
    setShowModal(false);
  }

  function toggleSubject(subject) {
    setForm(prev => {
      const exists = prev.subjects.includes(subject);
      return {
        ...prev,
        subjects: exists ? prev.subjects.filter(s => s !== subject) : [...prev.subjects, subject]
      };
    });
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800 font-sans">
      {/* Header */}
      <header className="sticky top-0 bg-white/70 backdrop-blur-md z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            initial={{ x: 300, scale: 0.9, opacity: 0 }}
            animate={{ x: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-4"
            aria-hidden
          >
            <div className="w-14 h-14 rounded-full bg-white shadow flex items-center justify-center">
              {/* شعار أيقوني */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L20 7L12 12L4 7L12 2Z" fill="#2c5f9e" />
                <path d="M4 10L12 15L20 10v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6z" fill="#4a9ae9" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">تربوي <span className="text-amber-400">Tarbawy</span></h1>
              <p className="text-sm text-gray-500">منصة تعليمية شاملة لجميع الأعمار</p>
            </div>
          </motion.div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#teacher" className="text-gray-700 hover:text-blue-600">المعلم</a>
            <a href="#departments" className="text-gray-700 hover:text-blue-600">الأقسام</a>
            <a href="#resources" className="text-gray-700 hover:text-blue-600">الموارد</a>
            <a href="#registration" className="text-gray-700 hover:text-blue-600">التسجيل</a>
            <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow">سجل الآن</button>
          </nav>

          {/* mobile menu */}
          <div className="md:hidden">
            <button onClick={() => setShowModal(true)} className="px-3 py-2 bg-blue-600 text-white rounded-md">سجل</button>
          </div>
        </div>
      </header>

      {/* Welcome overlay */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl px-8 py-4 shadow-lg pointer-events-auto">
            <p className="text-lg font-semibold">مرحبا بك في تربوي دوت كوم</p>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <section className="bg-white rounded-2xl p-8 shadow-lg grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-blue-900 mb-3">منصة "تربوي" التعليمية الشاملة</h2>
            <p className="text-gray-600 mb-4">منصة ممتعة متاحة للجميع، تقدم مناهج تعليمية لجميع الأعمار. اختر المادة أو السن أو التخصص وابدأ التعلم الآن.</p>

            <div className="mt-4">
              <h4 className="font-semibold mb-2">اختر سعر المادة</h4>
              <div className="flex gap-3 flex-wrap">
                {prices.map(p => (
                  <button
                    key={p}
                    onClick={() => setSelectedPrice(p)}
                    className={`px-4 py-2 rounded-lg border ${selectedPrice === p ? "bg-blue-600 text-white" : "bg-white text-gray-700"} shadow-sm`}
                  >
                    {p} ج
                  </button>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                <button onClick={buyNow} className="flex items-center gap-3 px-5 py-3 bg-emerald-500 text-white rounded-xl shadow hover:scale-[1.02]">اشترِ الآن عبر واتساب</button>
                <button onClick={() => setShowModal(true)} className="px-5 py-3 border rounded-xl">انضم الآن</button>
              </div>
            </div>
          </div>

          {/* Icons grid */}
          <div className="grid grid-cols-2 gap-4">
            <ActivityCard title="قراءة" description="كتب ومراجع" icon={BookIcon} />
            <ActivityCard title="تدريبات" description="تمارين تفاعلية" icon={ExerciseIcon} />
            <ActivityCard title="دروس فيديو" description="حلقات تعليمية" icon={VideoIcon} />
            <ActivityCard title="مشاريع" description="أنشطة تطبيقية" icon={ProjectIcon} />
          </div>
        </section>

        {/* Sections */}
        <section id="teacher" className="mt-10">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">المعلم</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-white rounded-xl shadow">
              <h4 className="font-semibold mb-2">معلومات المعلم</h4>
              <p><strong>الاسم:</strong> ————</p>
              <p><strong>ع/م/كود:</strong> ————</p>
              <p><strong>عدد ف/ف:</strong> ∞</p>
            </div>
            <div className="p-5 bg-white rounded-xl shadow">
              <h4 className="font-semibold mb-2">الأقسام التعليمية</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-3"><SmallIcon icon={ArabicIcon} />اللغة العربية</li>
                <li className="flex items-center gap-3"><SmallIcon icon={MathIcon} />الرياضيات</li>
                <li className="flex items-center gap-3"><SmallIcon icon={ScienceIcon} />العلوم</li>
                <li className="flex items-center gap-3"><SmallIcon icon={EnglishIcon} />الإنجليزية</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="departments" className="mt-10">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">الأقسام</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: "اللغة العربية", icon: ArabicIcon },
              { title: "الرياضيات", icon: MathIcon },
              { title: "العلوم", icon: ScienceIcon },
              { title: "الإنجليزية", icon: EnglishIcon },
              { title: "التاريخ", icon: HistoryIcon },
              { title: "الجغرافيا", icon: MapIcon }
            ].map(d => (
              <div key={d.title} className="p-5 bg-white rounded-xl shadow flex flex-col items-center gap-3">
                <SmallIcon icon={d.icon} className="w-12 h-12" />
                <h4 className="font-semibold">{d.title}</h4>
              </div>
            ))}
          </div>
        </section>

        <section id="resources" className="mt-10">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">موارد التعلم</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <ResourceCard title="كتب" items={["كتب منهجية أساسية", "مراجع للمعلمين"]} />
            <ResourceCard title="حلقات" items={["حلقات تفاعلية", "مراجعات"]} />
            <ResourceCard title="كورسات" items={["كورسات طلاب", "كورسات تطويرية"]} />
          </div>
        </section>

        <section id="registration" className="mt-10 mb-20">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">التسجيل في المنصة</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-6 bg-white rounded-xl shadow">
              <h4 className="font-semibold mb-3">تسجيل سريع</h4>
              <p className="text-sm text-gray-600 mb-4">اضغط "سجل الآن" لفتح نموذج التسجيل.</p>
              <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg">سجل الآن</button>
            </div>
            <div className="p-6 bg-white rounded-xl shadow">
              <h4 className="font-semibold mb-3">شراء مواد تعليمية</h4>
              <p className="text-sm text-gray-600 mb-4">اختر السعر ثم اضغط على زر واتساب لإكمال الدفع أو الاستفسار.</p>
              <div className="flex gap-3">
                <button onClick={buyNow} className="px-4 py-2 bg-emerald-500 text-white rounded-lg">اشترِ الآن عبر واتساب</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* WhatsApp floating button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button onClick={buyNow} aria-label="WhatsApp" className="flex items-center gap-3 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.52 3.48A11.9 11.9 0 0 0 12 0C5.373 0 0 5.373 0 12c0 2.116.554 4.087 1.6 5.84L0 24l6.44-1.68A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12 0-2.98-1.12-5.71-2.48-7.52z" fill="white" />
          </svg>
          <span className="hidden sm:inline">اطلب عبر واتساب</span>
        </button>
      </div>

      {/* Registration modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl w-full max-w-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold">نموذج التسجيل</h4>
              <button onClick={() => setShowModal(false)} className="text-gray-500">اغلاق</button>
            </div>

            <div className="flex gap-4 mb-4">
              <button onClick={() => setUserType("student")} className={`${userType === "student" ? "bg-blue-600 text-white" : "bg-gray-100"} px-3 py-2 rounded`}>طالب</button>
              <button onClick={() => setUserType("teacher")} className={`${userType === "teacher" ? "bg-blue-600 text-white" : "bg-gray-100"} px-3 py-2 rounded`}>معلم</button>
            </div>

            <form onSubmit={submitForm} className="space-y-4">
              <div>
                <label className="text-sm font-medium">الاسم</label>
                <input value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} required className="mt-1 w-full border rounded px-3 py-2" />
              </div>

              {userType === "student" && (
                <div>
                  <label className="text-sm font-medium">المستوى</label>
                  <select value={form.level} onChange={e => setForm(prev => ({ ...prev, level: e.target.value }))} className="mt-1 w-full border rounded px-3 py-2">
                    <option value="">اختر</option>
                    <option value="primary">ابتدائي</option>
                    <option value="intermediate">متوسط</option>
                    <option value="secondary">ثانوي</option>
                  </select>
                </div>
              )}

              <div>
                <label className="text-sm font-medium">المواد المفضلة (اختياري)</label>
                <div className="flex gap-2 flex-wrap mt-2">
                  {["اللغة العربية", "الرياضيات", "العلوم", "الإنجليزية"].map(s => (
                    <button type="button" key={s} onClick={() => toggleSubject(s)} className={`${form.subjects.includes(s) ? "bg-blue-600 text-white" : "bg-gray-100"} px-3 py-1 rounded`}>{s}</button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">إلغاء</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">إرسال</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


// Small reusable components and SVG icons (kept inside same file for single-file convenience)
function ActivityCard({ title, description, icon: Icon }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow flex flex-col items-start gap-3">
      <div className="bg-blue-50 p-2 rounded">{Icon && <Icon />}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}

function ResourceCard({ title, items }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow">
      <h4 className="font-semibold mb-2">{title}</h4>
      <ul className="text-sm text-gray-600 space-y-1">
        {items.map(i => <li key={i}>• {i}</li>)}
      </ul>
    </div>
  );
}

function SmallIcon({ icon: Icon, className = "w-6 h-6 text-blue-600" }) {
  return (
    <div className={className} aria-hidden>
      {Icon && <Icon />}
    </div>
  );
}

// SVG Icon components
const BookIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 5a2 2 0 0 1 2-2h11a3 3 0 0 1 3 3v12a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V5z" fill="#2c5f9e" />
  </svg>
);
const ExerciseIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2a2 2 0 0 1 2 2v6H10V4a2 2 0 0 1 2-2zM6 10h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8z" fill="#4a9ae9" />
  </svg>
);
const VideoIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5l4-3v10l-4-3v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z" fill="#ff9f43" />
  </svg>
);
const ProjectIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 3h16v4H4zM4 11h10v10H4z" fill="#28a745" />
  </svg>
);

const ArabicIcon = BookIcon;
const MathIcon = ExerciseIcon;
const ScienceIcon = ProjectIcon;
const EnglishIcon = VideoIcon;
const HistoryIcon = BookIcon;
const MapIcon = ProjectIcon;
