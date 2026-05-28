"use client";

import { usePrices } from "@/context/PricesContext";
import { fmt } from "@/lib/data";

export default function CategoryGrid() {
  const prices = usePrices();
  const meltedPrice = prices["m18"]?.v ?? 18180000;

  return (
    <section id="cats" className="cats">
      <div className="container">
        <div className="sec-head">
          <div className="sec-head-row">
            <div>
              <div className="sec-eyebrow">دسته‌بندی محصولات</div>
              <h2>محصولات اصلی بازار طلای ایران.</h2>
              <p>از سکه‌ی امامی تا طلای آبشده و شمش‌های استاندارد. هر دسته با قیمت لحظه‌ای و گواهی اصالت.</p>
            </div>
            <a href="#" className="sec-link">
              مشاهده همه دسته‌ها
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: "scaleX(-1)" }}>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="cats-grid">
          {/* Emami */}
          <a href="#" className="cat-card">
            <div className="cat-art cat-art-emami">
              <span className="cat-art-tag hot">پرفروش</span>
              <div className="coin"><div className="coin-stamp">
                <div className="coin-stamp-arc">امامی</div>
                <div className="coin-stamp-label">تمام</div>
                <div className="coin-stamp-year">۸٫۱۳ G</div>
              </div></div>
              <div className="coin"><div className="coin-stamp">
                <div className="coin-stamp-arc">امامی</div>
                <div className="coin-stamp-label">نیم</div>
              </div></div>
              <div className="coin"><div className="coin-stamp">
                <div className="coin-stamp-label">ربع</div>
              </div></div>
            </div>
            <div className="cat-body">
              <div className="cat-title">سکه امامی و بهار آزادی</div>
              <div className="cat-desc">تمام، نیم، ربع و گرمی — هر دو نوع بهار آزادی و امامی، با قیمت لحظه‌ای.</div>
              <div className="cat-foot">
                <span className="from">شروع از <b>۵۲٬۵۰۰٬۰۰۰ ت</b></span>
                <span className="cat-foot-arrow">مشاهده ←</span>
              </div>
            </div>
          </a>

          {/* Parsian */}
          <a href="#" className="cat-card">
            <div className="cat-art cat-art-parsian">
              <span className="cat-art-tag">با بسته‌بندی</span>
              <div className="parsian-card">
                <div className="coin"><div className="coin-stamp">
                  <div className="coin-stamp-arc">PARSIAN</div>
                  <div className="coin-stamp-label">1g</div>
                  <div className="coin-stamp-year">9999</div>
                </div></div>
              </div>
            </div>
            <div className="cat-body">
              <div className="cat-title">سکه پارسیان</div>
              <div className="cat-desc">از ۰٫۱ گرم تا ۲ گرم. آماده‌ی هدیه با بسته‌بندی مخصوص و گواهی اصالت.</div>
              <div className="cat-foot">
                <span className="from">شروع از <b>۲٬۲۴۳٬۰۰۰ ت</b></span>
                <span className="cat-foot-arrow">مشاهده ←</span>
              </div>
            </div>
          </a>

          {/* Melted */}
          <a href="#" className="cat-card">
            <div className="cat-art cat-art-melted">
              <span className="cat-art-tag">عیار آزمایشگاهی</span>
              <div className="melted" />
            </div>
            <div className="cat-body">
              <div className="cat-title">طلای آبشده</div>
              <div className="cat-desc">آبشده‌ی ۱۸ عیار و ۹۹۵ با وزن و عیار آزمایشگاهی. قیمت‌گذاری بر اساس گرم ۱۸ عیار.</div>
              <div className="cat-foot">
                <span className="from">گرم ۱۸ ع <b>{fmt(meltedPrice)}</b></span>
                <span className="cat-foot-arrow">مشاهده ←</span>
              </div>
            </div>
          </a>

          {/* Bars */}
          <a href="#" className="cat-card">
            <div className="cat-art cat-art-bars">
              <span className="cat-art-tag hot">گواهی PAMP</span>
              <div className="bar b1"><div className="bar-stamp">
                <div className="bar-brand">SHAMSH</div>
                <div className="bar-w">5g</div>
                <div className="bar-fine">999.9</div>
              </div></div>
              <div className="bar b2"><div className="bar-stamp">
                <div className="bar-brand">SH</div>
                <div className="bar-w">1g</div>
              </div></div>
              <div className="bar b3"><div className="bar-stamp">
                <div className="bar-brand">SH</div>
                <div className="bar-w">10g</div>
              </div></div>
            </div>
            <div className="cat-body">
              <div className="cat-title">شمش طلا (سرمایه‌گذاری)</div>
              <div className="cat-desc">شمش‌های استاندارد ایران از ۱ گرم تا ۱۰۰ گرم. خلوص ۹۹۹٫۹، گواهی blockchain.</div>
              <div className="cat-foot">
                <span className="from">شروع از <b>۲۸٬۹۳۰٬۰۰۰ ت</b></span>
                <span className="cat-foot-arrow">مشاهده ←</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
