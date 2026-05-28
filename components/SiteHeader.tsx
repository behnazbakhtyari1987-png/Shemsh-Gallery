import ShemeshLogo from "./ShemeshLogo";

export default function SiteHeader() {
  return (
    <header className="header">
      <div className="container header-inner">
        {/* Brand */}
        <a href="#" className="brand" aria-label="Shemesh Gallery">
          <ShemeshLogo size={52} />
          <div className="brand-text">
            <div className="brand-name">Shemesh Gallery</div>
            <span className="brand-sub">SHEMESH GALLERY · EST. 2018</span>
          </div>
        </a>

        {/* Search */}
        <div className="search">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input type="search" placeholder="جستجو در سکه امامی، پارسیان، آبشده و شمش طلا…" />
          <button className="search-select" type="button">
            همه دسته‌ها
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Actions */}
        <div className="header-actions">
          <button className="h-act" aria-label="علاقه‌مندی">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>علاقه‌مندی</span>
          </button>
          <button className="h-act" aria-label="سبد خرید">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" />
              <path d="M3 4h2l2.5 11h11l2-8H6" />
            </svg>
            <span>سبد خرید</span>
            <span className="badge">۲</span>
          </button>
          <a href="#" className="btn-login">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
            </svg>
            ورود / ثبت نام
          </a>
        </div>
      </div>
    </header>
  );
}
