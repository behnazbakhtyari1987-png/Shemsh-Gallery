import ShemeshLogo from "./ShemeshLogo";

const FOOTER_LINKS = [
  {
    title: "محصولات",
    links: ["سکه امامی", "سکه بهار آزادی", "سکه پارسیان", "طلای آبشده", "شمش طلا"],
  },
  {
    title: "خدمات",
    links: ["قیمت لحظه‌ای", "بازخرید", "طرح پس‌انداز", "ماشین حساب", "پیگیری سفارش"],
  },
  {
    title: "شرکت",
    links: ["درباره ما", "خزانه", "همکاران", "تماس با ما", "فرصت‌های شغلی"],
  },
  {
    title: "حقوقی",
    links: ["شرایط استفاده", "حریم خصوصی", "ضد پولشویی", "مجوزها", "گزارش مشکل"],
  },
];

export default function SiteFooter() {
  return (
    <footer>
      <div className="container">
        <div className="ft-top">
          {/* Brand column */}
          <div className="ft-brand">
            <a href="#" className="brand">
              <ShemeshLogo size={52} />
              <div className="brand-text">
                <div className="brand-name">Shemesh Gallery</div>
                <span className="brand-sub">SHEMESH GALLERY · EST. 2018</span>
              </div>
            </a>
            <p className="ft-tag">
              مرجع تخصصی معاملات طلا و سکه ایران. مالکیت طلای فیزیکی، با اعتماد دیجیتال.
              ثبت‌شده در اتحادیه طلا و مرکز مبادله ایران.
            </p>
            <div className="ft-contact">
              <div className="ft-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.05a16 16 0 0 0 6 6l1.41-1.41a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                ۰۲۱ – ۹۱۰۰ ۸۸۰۰
              </div>
              <div className="ft-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
                hello@shamshgallery.ir
              </div>
              <div className="ft-contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                تهران، خیابان فردوسی، پلاک ۲۰۸
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="ft-cols">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((link) => (
                    <li key={link}><a href="#">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Mid strip: trust badges + payment methods */}
        <div className="ft-mid">
          <div className="ft-badges">
            <span className="ft-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2L4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z" />
              </svg>
              اتحادیه طلا · GU-118402
            </span>
            <span className="ft-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 21V10l9-6 9 6v11" /><path d="M9 21v-6h6v6" />
              </svg>
              بورس کالا · IME/G-3091
            </span>
            <span className="ft-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" />
              </svg>
              نماد اعتماد الکترونیک
            </span>
          </div>
          <div className="ft-payments">
            {["شاپرک", "PSP", "3DS", "SSL"].map((p) => (
              <span key={p} className="ft-pay">{p}</span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="ft-bottom">
          <span>© ۱۴۰۴ Shemesh Gallery. تمامی حقوق محفوظ است.</span>
          <div className="ft-bottom-links">
            <a href="#">نقشه سایت</a>
            <a href="#">رسانه</a>
            <a href="#">برند</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
