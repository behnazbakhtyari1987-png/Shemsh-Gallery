export default function UtilityBar() {
  return (
    <div className="util">
      <div className="container util-inner">
        <div className="util-l">
          <span className="util-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.05a16 16 0 0 0 6 6l1.41-1.41a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            ۰۲۱ – ۹۱۰۰ ۸۸۰۰
          </span>
          <span className="util-divider" />
          <span className="util-item">پشتیبانی ۲۴ ساعته</span>
          <span className="util-divider" />
          <span className="util-item">تسویه آنی · کمتر از ۳۰ دقیقه</span>
        </div>
        <div className="util-r">
          <a href="#">پیگیری سفارش</a>
          <span className="util-divider" />
          <a href="#">راهنمای خرید</a>
          <span className="util-divider" />
          <a href="#" className="util-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
            </svg>
            EN / فا
          </a>
        </div>
      </div>
    </div>
  );
}
