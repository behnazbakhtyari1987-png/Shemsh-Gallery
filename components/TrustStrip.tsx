const TRUST_ITEMS = [
  {
    title: "تسویه آنی",
    sub: "واریز در کمتر از ۳۰ دقیقه",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2 3 14h7l-1 8 11-14h-8l1-6z" />
      </svg>
    ),
  },
  {
    title: "مجوز بانک مرکزی",
    sub: "ثبت شده در نماد اعتماد",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "نگهداری امن",
    sub: "خزانه‌ی بیمه‌شده‌ی ۱۰۰٪",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "تحویل بیمه‌شده",
    sub: "پیک حفاظت‌شده در ۲۴ ساعت",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="1" y="7" width="14" height="10" rx="1.5" />
        <path d="M15 10h4l2 3v4h-6V10z" />
        <circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
      </svg>
    ),
  },
];

export default function TrustStrip() {
  return (
    <section className="trust" style={{ padding: 0 }}>
      <div className="container">
        <div className="trust-inner">
          {TRUST_ITEMS.map((item) => (
            <div key={item.title} className="trust-item">
              <div className="trust-icon">{item.icon}</div>
              <div>
                <div className="trust-t">{item.title}</div>
                <div className="trust-s">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
