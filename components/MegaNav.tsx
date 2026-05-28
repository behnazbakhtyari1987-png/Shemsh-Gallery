/* Pure-CSS hover mega-nav — no client state needed */
export default function MegaNav() {
  return (
    <nav className="meganav">
      <div className="container">
        <div className="meganav-inner">

          {/* Emami & Bahar — with dropdown */}
          <div className="meganav-item">
            <button className="meganav-link active">
              سکه امامی و بهار آزادی
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="megapanel">
              <div className="megapanel-grid">
                <div className="megapanel-cols">
                  <div>
                    <h5>سکه امامی</h5>
                    <ul>
                      <li><a href="#">تمام امامی <span className="arrow">←</span></a></li>
                      <li><a href="#">نیم امامی <span className="arrow">←</span></a></li>
                      <li><a href="#">ربع امامی <span className="arrow">←</span></a></li>
                      <li><a href="#">سکه گرمی <span className="arrow">←</span></a></li>
                    </ul>
                  </div>
                  <div>
                    <h5>سکه بهار آزادی</h5>
                    <ul>
                      <li><a href="#">تمام بهار آزادی <span className="arrow">←</span></a></li>
                      <li><a href="#">نیم بهار آزادی <span className="arrow">←</span></a></li>
                      <li><a href="#">ربع بهار آزادی <span className="arrow">←</span></a></li>
                      <li><a href="#">سکه‌های قدیمی <span className="arrow">←</span></a></li>
                    </ul>
                  </div>
                </div>
                <div className="megapanel-feature">
                  <div className="megapanel-feature-card">
                    <h4>سکه تمام امامی</h4>
                    <p>گواهی اصالت، تسویه آنی، تحویل ۲۴ ساعته.</p>
                    <a href="#" className="btn btn-gold btn-sm">مشاهده ›</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Parsian — with dropdown */}
          <div className="meganav-item">
            <button className="meganav-link">
              سکه پارسیان
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="megapanel">
              <div className="megapanel-grid">
                <div className="megapanel-cols">
                  <div>
                    <h5>وزن‌های استاندارد</h5>
                    <ul>
                      <li><a href="#">پارسیان ۰٫۱ گرم <span className="arrow">←</span></a></li>
                      <li><a href="#">پارسیان ۰٫۲ گرم <span className="arrow">←</span></a></li>
                      <li><a href="#">پارسیان ۰٫۳ گرم <span className="arrow">←</span></a></li>
                      <li><a href="#">پارسیان ۰٫۵ گرم <span className="arrow">←</span></a></li>
                    </ul>
                  </div>
                  <div>
                    <h5>هدیه و سرمایه‌گذاری</h5>
                    <ul>
                      <li><a href="#">پارسیان ۱ گرم <span className="arrow">←</span></a></li>
                      <li><a href="#">پارسیان ۲ گرم <span className="arrow">←</span></a></li>
                      <li><a href="#">بسته‌بندی هدیه <span className="arrow">←</span></a></li>
                      <li><a href="#">سفارش حکاکی <span className="arrow">←</span></a></li>
                    </ul>
                  </div>
                </div>
                <div className="megapanel-feature">
                  <div className="megapanel-feature-card">
                    <h4>شروع با هر بودجه</h4>
                    <p>سکه‌های پارسیان از ۰٫۱ گرم. کوچک‌ترین قدم.</p>
                    <a href="#" className="btn btn-gold btn-sm">شروع ›</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="meganav-item">
            <button className="meganav-link">طلای آبشده</button>
          </div>
          <div className="meganav-item">
            <button className="meganav-link">شمش طلا</button>
          </div>
          <div className="meganav-item">
            <button className="meganav-link">قیمت لحظه‌ای</button>
          </div>

          <a href="#" className="meganav-cta">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M13 2 3 14h7l-1 8 11-14h-8l1-6z" />
            </svg>
            تسویه آنی
          </a>
        </div>
      </div>
    </nav>
  );
}
