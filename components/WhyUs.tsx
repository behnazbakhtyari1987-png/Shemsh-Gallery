const WHY_ITEMS = [
  {
    num: "۰۱ · شفافیت",
    title: "قیمت‌گذاری شفاف بازار",
    desc: "هر معامله با قیمت لحظه‌ای بازار تهران. اسپرد دقیق هر محصول پیش از خرید نمایش داده می‌شود.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    points: ["بدون کارمزد پنهان", "قیمت تضمین‌شده تا تأیید سفارش", "نمودار لحظه‌ای بازار"],
  },
  {
    num: "۰۲ · امنیت",
    title: "نگهداری امن (Secure Custody)",
    desc: "خزانه‌ی فیزیکی بیمه‌شده‌ی ۱۰۰٪ توسط بیمه ایران. پرداخت با درگاه‌های شاپرک و رمزنگاری ۳-D Secure.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 2L4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    points: ["خزانه‌ی فیزیکی بیمه‌شده", "پیک حفاظت‌شده با رهگیری", "احراز هویت دومرحله‌ای"],
  },
  {
    num: "۰۳ · گواهی اصالت",
    title: "عیار تضمین‌شده (Certified Purity)",
    desc: "هر شمش، سکه و قطعه‌ی آبشده با QR یکتا و گواهی blockchain ثبت می‌شود. اصالت در یک ثانیه قابل راستی‌آزمایی.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 10h8M8 14h5" />
        <circle cx="17" cy="20" r="2.5" />
        <path d="m16 19 1 1 2-2" />
      </svg>
    ),
    points: ["آزمایشگاه XRF داخلی", "گواهی blockchain روی هر قطعه", "ضمانت بازخرید با قیمت روز"],
  },
];

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="m5 12 5 5 9-11" />
  </svg>
);

export default function WhyUs() {
  return (
    <section className="why">
      <div className="container why-inner">
        <div className="sec-head">
          <div className="sec-eyebrow">چرا شمش گالری</div>
          <h2>شفافیت، امنیت، سهولت.</h2>
          <p>سه اصلی که تجربه‌ی خرید طلا را برای صدها هزار مشتری در ایران بازتعریف کرد.</p>
        </div>
        <div className="why-grid">
          {WHY_ITEMS.map((item) => (
            <article key={item.num} className="why-card">
              <div className="why-num">{item.num}</div>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <ul className="why-card-list">
                {item.points.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
