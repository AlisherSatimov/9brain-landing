const questions = [
  "Bugun nima muhim?",
  "Kimdan nimani kutyapman?",
  "Yaqin kunlarda qanday to‘lov bor?",
] as const;

type Feature = {
  title: string;
  text: string;
  color: "c-tasks" | "c-waiting" | "c-inbox" | "c-payments" | "c-danger";
};

const features: readonly Feature[] = [
  {
    title: "Rejalar",
    text: "Maqsad va loyihalar. Har birida “Qayerda qoldim?” va keyingi qadam turadi.",
    color: "c-payments",
  },
  {
    title: "Ishlar",
    text: "To‘rt holat: Qilmoqchiman, Qilyapman, Kutilmoqda, Bajarildi. Kimdan javob kutayotganingiz ham yodda turadi.",
    color: "c-tasks",
  },
  {
    title: "G‘oyalar",
    text: "Hali ish bo‘lmagan fikrlar. Kerakli kuni yana ko‘zingizga chiqadi.",
    color: "c-waiting",
  },
  {
    title: "Qaydlar",
    text: "Eslab qolish kerak bo‘lgan mayda ma’lumotlar: qayerga qo‘ydim, qaysi raqam, qaysi manzil.",
    color: "c-inbox",
  },
  {
    title: "Doimiy to‘lovlar",
    text: "Obuna, kommunal, ijara, nasiya. To‘lov kuni yaqinlashsa eslatadi, “To‘landi” bilan belgilaysiz.",
    color: "c-payments",
  },
  {
    title: "Kirim-chiqim",
    text: "So‘m, dollar va yevro alohida hisoblanadi. Oy oxirida shu oy farqini ko‘rasiz.",
    color: "c-tasks",
  },
];

type Step = { label: string; title: string; text: string; example?: string };

const steps: readonly Step[] = [
  {
    label: "1-qadam",
    title: "Yozasiz",
    text: "Bitta maydon, 2 soniya. Ilovadagi “+” tugmasi yoki Telegram bot orqali.",
    example: "-25 ming taksi",
  },
  {
    label: "2-qadam",
    title: "Keyin tartiblaysiz",
    text: "Yozuv avval Inbox’ga tushadi. Bo‘sh vaqtingizda vazifa, g‘oya, qayd yoki pulga ajratasiz.",
  },
  {
    label: "3-qadam",
    title: "Vaqtida eslatadi",
    text: "Har kuni 08:00 da Telegram’ga qisqa xulosa keladi. Muhim narsa o‘z vaqtida o‘zi chiqadi.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#asosiy">
        Asosiy qismga o‘tish
      </a>

      <header className="wrap top">
        <div className="logo" aria-label="9brain">
          <span className="logo-mark" aria-hidden="true">
            9
          </span>
          <span>9brain</span>
        </div>
        <span className="chip">
          <span className="chip-dot" aria-hidden="true" />
          Tez kunda
        </span>
      </header>

      <main id="asosiy" className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <h1 id="hero-title">
              Boshda saqlamang. <span>Hammasi yodda.</span>
            </h1>
            <p className="lead">
              Rejalar, ishlar, g‘oyalar, qaydlar, doimiy to‘lovlar va
              kirim-chiqim bitta joyda. Kerakli narsa vaqtida o‘zi eslatiladi.
            </p>
            <p className="hero-note">
              Telefonga o‘rnatiladigan ilova va Telegram bot. O‘zbekcha,
              Toshkent vaqti bilan.
            </p>
          </div>

          <div className="preview" aria-label="Bugun ekranidan namuna">
            <div className="preview-head">
              <span className="preview-date">Bugun</span>
              <span className="preview-title">Kun xulosasi</span>
            </div>
            <div className="preview-summary">
              2 ta to‘lov · 3 ta ish · 1 ta javob kutilmoqda
            </div>
            <div className="preview-card c-danger">
              <span>
                Internet
                <small>Kecha bo‘lishi kerak edi</small>
              </span>
              <span className="tag">Kechikkan</span>
            </div>
            <div className="preview-card c-payments">
              <span>
                Ijara
                <small>Bugun</small>
              </span>
              <span className="tag">To‘lov</span>
            </div>
            <div className="preview-card c-waiting">
              <span>
                Dizayn tasdig‘i
                <small>Mijozdan · payshanba kuni so‘rash</small>
              </span>
              <span className="tag">Kutilmoqda</span>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="savollar">
          <h2 id="savollar">Ochganingizda uch savolga javob</h2>
          <ol className="questions">
            {questions.map((q, i) => (
              <li key={q}>
                <span className="q-num" aria-hidden="true">
                  {i + 1}
                </span>
                {q}
              </li>
            ))}
          </ol>
        </section>

        <section className="section" aria-labelledby="imkoniyatlar">
          <h2 id="imkoniyatlar">Hammasi bitta joyda</h2>
          <p className="section-lead">
            Bir nechta ilova va daftar o‘rniga bitta joy, bitta qidiruv va
            bitta “Bugun” ekrani.
          </p>
          <ul className="features">
            {features.map((f) => (
              <li key={f.title} className={`feature ${f.color}`}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="qanday">
          <h2 id="qanday">Qanday ishlaydi</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.label} className="step">
                <span className="step-label">{s.label}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.example ? (
                  <span>
                    <span className="example">{s.example}</span>
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="section" aria-labelledby="tez-kunda">
          <div className="soon">
            <h2 id="tez-kunda">Tez kunda</h2>
            <p>
              9brain hozir ishlab chiqilmoqda. Tayyor bo‘lganda shu sahifada
              ochiladi.
            </p>
            <ul>
              <li>Telefonga o‘rnatiladigan ilova (PWA)</li>
              <li>Telegram bot: yozish, eslatmalar va ertalabki xulosa</li>
              <li>Ma’lumotlaringiz faqat o‘zingizga ko‘rinadi</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <span>© 2026 9brain</span>
        <span>Hammasi yodda</span>
      </footer>
    </>
  );
}
