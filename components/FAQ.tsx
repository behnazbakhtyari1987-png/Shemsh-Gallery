"use client";

import { useState } from "react";
import { toFa } from "@/lib/data";

const FAQS = [
  {
    q: "از کجا مطمئن شوم سکه و شمش اصل است؟",
    a: "هر قطعه (سکه امامی، پارسیان، آبشده یا شمش) با کد QR یکتا و گواهی blockchain ثبت می‌شود. با اسکن QR، اصالت، عیار، وزن و تاریخچه‌ی کامل در یک ثانیه قابل راستی‌آزمایی است. سکه‌های امامی و بهار آزادی مستقیماً از بانک مرکزی تأمین می‌شود.",
  },
  {
    q: "تسویه‌ی آنی چقدر سریع است؟",
    a: "پس از تأیید فروش طلا، وجه در کمتر از ۳۰ دقیقه به حساب بانکی شما واریز می‌شود. تسویه از ۸ صبح تا ۱۰ شب در روزهای کاری و آخر هفته‌ها فعال است.",
  },
  {
    q: "آیا می‌توانم طلایم را به شما بازفروش کنم؟",
    a: "بله. هر سکه، شمش یا قطعه‌ی آبشده‌ای که از ما خریده‌اید را با قیمت روز بازار بازخرید می‌کنیم. کافی است در حساب کاربری روی «بازخرید» بزنید — وجه ظرف ۲۴ ساعت واریز می‌شود.",
  },
  {
    q: "حداقل مبلغ خرید چقدر است؟",
    a: "کوچک‌ترین محصول، سکه‌ی پارسیان ۰٫۱ گرم است (حدود ۲٬۲۴۳٬۰۰۰ تومان). هیچ حداقل سرمایه‌گذاری اجباری در پلتفرم وجود ندارد و با هر بودجه‌ای می‌توانید شروع کنید.",
  },
  {
    q: "تحویل چقدر طول می‌کشد؟",
    a: "تحویل با پیک حفاظت‌شده در ۸ کلان‌شهر (تهران، مشهد، اصفهان، تبریز، شیراز، کرج، اهواز، قم) در کمتر از ۲۴ ساعت پس از تأیید پرداخت انجام می‌شود. در سایر شهرها بین ۲ تا ۴ روز کاری.",
  },
  {
    q: "اسپرد و کارمزد چقدر است؟",
    a: "اسپرد (تفاوت قیمت خرید و فروش) معمولاً بین ۰٫۹٪ تا ۲٪ بسته به نوع و وزن محصول است. سکه‌های تمام و شمش‌های سنگین اسپرد کمتری دارند. تمام اسپردها پیش از تأیید سفارش به‌صورت شفاف نمایش داده می‌شوند. بدون کارمزد پنهان.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="faq-section">
      <div className="container">
        <div className="sec-head">
          <div className="sec-eyebrow">سؤالات متداول</div>
          <h2>هر چیزی که می‌خواهید بپرسید.</h2>
        </div>
        <div className="faq-grid">
          {/* Side card */}
          <div className="faq-side">
            <h3>هنوز سؤالی دارید؟</h3>
            <p>تیم پشتیبانی ما ۲۴ ساعته آماده‌ی پاسخگویی است. تماس بگیرید یا چت زنده را امتحان کنید.</p>
            <div className="faq-side-row">
              <span className="faq-side-k">زمان پاسخ</span>
              <span className="faq-side-v">&lt; ۲ دقیقه</span>
            </div>
            <div className="faq-side-row">
              <span className="faq-side-k">ساعت کار</span>
              <span className="faq-side-v">۲۴ / ۷</span>
            </div>
            <div className="faq-side-row">
              <span className="faq-side-k">زبان‌ها</span>
              <span className="faq-side-v">FA · EN · AR</span>
            </div>
            <div style={{ marginTop: 24 }}>
              <a href="#" className="btn btn-gold btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                شروع چت زنده
              </a>
            </div>
          </div>

          {/* Accordion */}
          <div className="faq-list">
            {FAQS.map((faq, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={i} className={`faq-item${isOpen ? " open" : ""}`}>
                  <button
                    className="faq-q"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                  >
                    <span className="faq-q-num">{toFa(String(i + 1).padStart(2, "0"))}</span>
                    <span className="faq-q-text">{faq.q}</span>
                    <span className="faq-plus" aria-hidden="true" />
                  </button>
                  <div className="faq-a-wrap">
                    <div className="faq-a-inner">{faq.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
