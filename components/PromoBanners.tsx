export default function PromoBanners() {
  return (
    <section className="promos">
      <div className="container">
        <div className="promo-grid">
          {/* Promo 1 — wide, dark emerald */}
          <div className="promo promo-1">
            <div className="promo-content">
              <span className="promo-eyebrow">پیشنهاد ویژه</span>
              <h3>
                با <span className="gold-text">۱۰۰ هزار تومان</span><br />
                سرمایه‌گذاری در طلا را شروع کنید.
              </h3>
              <p>سکه‌های پارسیان از ۰٫۱ گرم. کوچک‌ترین قدم برای ساختن سبد طلایی. بدون حداقل سفارش.</p>
              <div>
                <a href="#" className="btn btn-gold">
                  شروع سرمایه‌گذاری
                  <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: "scaleX(-1)" }}>
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="promo-art">
              <div className="parsian-card">
                <div className="coin">
                  <div className="coin-stamp">
                    <div className="coin-stamp-arc">پارسیان</div>
                    <div className="coin-stamp-label">0.1g</div>
                    <div className="coin-stamp-year">9999</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Promo 2 — narrow, gold tint */}
          <div className="promo promo-2">
            <div className="promo-content">
              <span className="promo-eyebrow">طرح پس‌انداز طلا</span>
              <h3>هر ماه یک قدم، به سبد طلایتان.</h3>
              <p>کسر خودکار از حساب، خرید لحظه‌ای، بدون کارمزد.</p>
              <div>
                <a href="#" className="btn btn-gold btn-sm">آشنایی بیشتر</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
