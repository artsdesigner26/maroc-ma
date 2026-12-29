(function () {
  const D = window.MAROC_DATA;
  const ICONS = {
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m2 7 4.5 4.5L12 4l5.5 7.5L22 7l-2 12H4L2 7Z"/><path d="M5 19h14" stroke-linecap="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4" stroke-linecap="round"/></svg>',
    arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6 6-6-6 6-6"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>',
    globe: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    file: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6V3Z"/><path d="M14 3v5h5M9 13h6M9 17h4" stroke-linecap="round"/></svg>',
    heart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-8-4.8-8-10.2A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8 3C20 15.2 12 20 12 20Z"/></svg>',
    health: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5V4Z"/></svg>',
    edu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 10 12 5l10 5-10 5L2 10Z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>',
    briefcase: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/></svg>',
    laptop: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20" stroke-linecap="round"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };

  const state = {
    view: 'home', // 'home' | 'services' | 'news' | 'compare' | 'components'
    lang: 'العربية',
    instKey: 'البرلمان',
    srvAudience: 'مواطن',
    srvCategory: 'الكل',
    srvScope: 'الكل',
    srvQuery: '',
    newsCat: 'الكل',
    newsQuery: '',
    newsDate: '',
    newsPage: 1,
    newsShowAll: false,
    modal: null,
    mobileMenu: false,
    baPos: { home: 50, services: 50, news: 50 }
  };

  const app = document.getElementById('app');

  function btn(label, { style = 'primary', size = 'md', attrs = '', extraClass = '' } = {}) {
    return `<button class="btn-ma btn-${style} btn-${size} ${extraClass}" ${attrs}><span>${label}</span>${ICONS.arrow}</button>`;
  }

  function renderStudioBar() {
    const items = [
      ['home', 'الصفحة الرئيسية'],
      ['services', 'الخدمات الرقمية'],
      ['news', 'الأخبار والمستجدات'],
      ['compare', 'مقارنة قبل / بعد (3 نماذج)'],
      ['components', 'مكتبة المكوّنات والخطوط']
    ];
    return `
      <div class="studio-bar">
        <div class="studio-bar-inner">
          <div class="studio-brand">${ICONS.crown.replace('viewBox', 'width="16" height="16" viewBox')} <span>Maroc.ma · إعادة التصميم المغربي التراثي</span></div>
          <div class="studio-tabs">
            ${items.map(([k, l]) => `<button class="studio-tab ${state.view === k ? 'active' : ''}" data-view="${k}">${l}</button>`).join('')}
          </div>
          <a class="studio-figma-link" href="https://www.figma.com/design/8GEUyZMh7KeFSxh3COJCfK" target="_blank" rel="noopener">فتح ملف Figma ↖</a>
        </div>
      </div>
    `;
  }

  function renderHeader(activePage) {
    return `
      <header>
        <div class="top-utility">
          <div class="container top-utility-inner">
            <div class="utility-group">${ICONS.crown}<span>المملكة المغربية | البوابة الوطنية الرسمية</span></div>
            <div class="utility-group">${ICONS.shield}<span>معلومات موثوقة، خدمات أقرب إليك</span></div>
          </div>
        </div>
        <div class="main-header">
          <div class="container main-header-inner">
            <a class="brand-link" href="#" data-view="home">
              <div class="brand-seal">${ICONS.crown.replace('viewBox', 'width="24" height="24" viewBox')}</div>
              <div>
                <div class="brand-wordmark"><span>Maroc</span>.ma</div>
                <div class="brand-sub">البوابة الوطنية للمملكة المغربية</div>
              </div>
            </a>
            <nav class="primary-nav ${state.mobileMenu ? 'open' : ''}" aria-label="التنقل الرئيسي">
              <button class="nav-link ${activePage === 'home' ? 'active' : ''}" data-view="home">الرئيسية</button>
              <button class="nav-link ${activePage === 'news' ? 'active' : ''}" data-view="news">الأخبار والمستجدات</button>
              <button class="nav-link ${activePage === 'services' ? 'active' : ''}" data-view="services">الخدمات الرقمية</button>
              <button class="nav-link" data-scroll-discover="1">اكتشف المغرب ▾</button>
            </nav>
            <div class="header-controls">
              <details class="lang-details">
                <summary class="lang-summary">${ICONS.globe}<span>${state.lang}</span><span>▾</span></summary>
                <div class="lang-menu">
                  ${['العربية', 'Français', 'English', 'Español'].map(l => `<button class="${state.lang === l ? 'active' : ''}" data-lang="${l}"><span>${l}</span>${state.lang === l ? '✓' : ''}</button>`).join('')}
                </div>
              </details>
              <a href="https://www.identitenumerique.ma" target="_blank" rel="noopener">${btn('تسجيل الدخول الموحد', { style: 'primary', size: 'sm' })}</a>
              <button class="mobile-menu-btn" data-toggle-menu="1" aria-label="قائمة التنقل">${ICONS.menu}</button>
            </div>
          </div>
        </div>
        <div class="subheader">
          <div class="container subheader-inner">
            <div class="subheader-greet">مرحباً بكم في بوابتكم الوطنية</div>
            <form class="subheader-search" id="globalSearchForm">
              ${ICONS.search}
              <input name="q" type="text" value="${state.srvQuery}" placeholder="ابحث عن خدمة، معلومة أو خبر..." />
              ${btn('بحث', { style: 'primary', size: 'sm', attrs: 'type="submit"' })}
            </form>
            <a class="feedback-link" href="https://www.chikaya.ma" target="_blank" rel="noopener">شاركونا آراءكم ${ICONS.arrow.replace('class="arrow"', 'width="14" height="14"')}</a>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-col">
            <div class="brand-wordmark" style="color:#fff;margin-bottom:10px"><span>Maroc</span>.ma — البوابة الوطنية</div>
            <p style="color:#CBD0D8;font-size:13px;margin:0 0 14px;max-width:340px">بوابتكم إلى المغرب. معلومات موثوقة وخدمات رقمية من أجل إدارة أقرب إلى الجميع.</p>
            <div style="display:flex;gap:14px;font-family:var(--font-nav);font-size:13px;color:var(--gold-400)">
              <a href="https://www.facebook.com/Maroc.ma" target="_blank" rel="noopener">فيسبوك ‹</a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener">يوتيوب ‹</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>عن البوابة</h4>
            <ul>
              <li><a href="#" data-scroll-discover="1">تعرف على المغرب</a></li>
              <li><a href="#" data-view="news">الأخبار والمستجدات</a></li>
              <li><a href="#" data-view="services">خريطة الموقع</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>روابط مؤسسية</h4>
            <ul>
              <li><a href="https://www.cg.gov.ma" target="_blank" rel="noopener">رئاسة الحكومة</a></li>
              <li><a href="https://www.parlement.ma" target="_blank" rel="noopener">البرلمان المغربي</a></li>
              <li><a href="https://www.chikaya.ma" target="_blank" rel="noopener">البوابة الوطنية للشكايات</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>خدمات ومساعدة</h4>
            <ul>
              <li><a href="#" data-view="services">الخدمات الرقمية</a></li>
              <li><a href="https://www.identitenumerique.ma" target="_blank" rel="noopener">الهوية الرقمية</a></li>
              <li><a href="https://www.chikaya.ma" target="_blank" rel="noopener">تواصل معنا</a></li>
            </ul>
          </div>
        </div>
        <div class="container footer-legal">
          <div>© 2026 Maroc.ma — مقترح إعادة تصميم البوابة الوطنية المغربية</div>
          <div>إشعار قانوني · سياسة الخصوصية · اتصال آمن HTTPS</div>
        </div>
      </footer>
    `;
  }

  function renderNewsCard(item) {
    return `
      <article class="news-card">
        <img class="news-card-img" src="${item.image}" alt="معالم المغرب وتراثه المعماري" />
        <div class="news-card-body">
          <div class="news-card-meta">
            <span class="badge badge-${item.tone}">${item.category}</span>
            <span class="news-time">${item.time}</span>
          </div>
          <h3 class="h3-card">${item.title}</h3>
          <p class="news-excerpt">${item.excerpt}</p>
          <div class="news-card-foot">
            ${btn('اقرأ المزيد', { style: 'secondary', size: 'sm', attrs: `data-open-news="${item.id}"` })}
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const inst = D.institutions.find(i => i.key === state.instKey) || D.institutions[2];
    return `
      ${renderHeader('home')}
      <section class="hero">
        <div class="hero-grid">
          <div class="hero-text">
            <div class="eyebrow gold"><span class="eyebrow-rule"></span><span>أصالة. تنوع. مستقبل.</span></div>
            <h1 class="h1-display">المغرب.. أصالة متجذرة،<br><span class="accent">وطموح يتجدد</span></h1>
            <p class="lead">بوابتكم إلى أخبار المملكة وخدماتها ومؤسساتها. مغرب يجمعنا، ومستقبل نبنيه معاً.</p>
            <div class="hero-ctas">
              ${btn('استعرض الخدمات', { style: 'primary', size: 'lg', attrs: 'data-view="services"' })}
              ${btn('آخر الأخبار', { style: 'secondary', size: 'lg', attrs: 'data-view="news"' })}
            </div>
            <div class="motto-line"><span class="eyebrow-rule"></span><span>مغرب يجمعنا</span></div>
          </div>
          <div class="hero-media">
            <img src="public/images/morocco-2.jpg" alt="معالم المغرب وتراثه المعماري" />
            <div class="hero-pill">${ICONS.pin}<span>المغرب، جمال المكان وروح التاريخ</span></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-head-text">
              <div class="eyebrow">خدمات في متناولك</div>
              <h2 class="h2-section">كيف يمكننا مساعدتك؟</h2>
            </div>
            ${btn('جميع الخدمات', { style: 'secondary', size: 'sm', attrs: 'data-view="services"' })}
          </div>
          <div class="quick-grid">
            ${D.quickCategories.map(c => `
              <button class="quick-card" data-jump-category="${c.name}">
                <div class="icon-chip" style="background:${c.bg};color:${c.color}">${ICONS[c.icon]}</div>
                <h3 class="h3-card" style="font-size:15px">${c.name}</h3>
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <section style="padding-bottom:56px">
        <div class="container">
          <div class="wc-banner">
            <div class="wc-right">
              <div class="wc-icon">${ICONS.globe.replace('width="16" height="16"', 'width="28" height="28"')}</div>
              <div>
                <div class="eyebrow gold">في أفق المستقبل</div>
                <h2 class="h2-section" style="margin:2px 0">معاً نحو مونديال 2030</h2>
                <p style="margin:0;color:var(--muted);font-size:14px">المغرب، إسبانيا والبرتغال.. شغف واحد يجمع العالم</p>
              </div>
            </div>
            <div class="wc-left">
              <div class="wc-count"><strong>1250</strong><span>يوماً على الانطلاق</span></div>
              <a href="https://www.frmf.ma" target="_blank" rel="noopener">${btn('اكتشف المزيد', { style: 'primary', size: 'md' })}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-cool">
        <div class="container">
          <div class="section-head">
            <div class="section-head-text">
              <div class="eyebrow">نبض المملكة</div>
              <h2 class="h2-section">الأخبار والمستجدات</h2>
            </div>
            ${btn('جميع الأخبار', { style: 'secondary', size: 'sm', attrs: 'data-view="news"' })}
          </div>
          <div class="news-inst-grid">
            <div class="news-grid-2">
              ${D.news.slice(0, 4).map(renderNewsCard).join('')}
            </div>
            <aside class="inst-card">
              <h2 class="h3-card" style="font-size:20px">مؤسسات المملكة</h2>
              <div class="inst-tabs" role="tablist" aria-label="المؤسسات">
                ${D.institutions.map(i => `<button class="inst-tab ${state.instKey === i.key ? 'active' : ''}" data-inst="${i.key}">${i.key}</button>`).join('')}
              </div>
              <div class="inst-icon">${ICONS.crown.replace('viewBox', 'width="26" height="26" viewBox')}</div>
              <h3 class="h3-card">${inst.title}</h3>
              <p style="margin:0;color:var(--muted);font-size:14px">${inst.desc}</p>
              <a href="${inst.url}" target="_blank" rel="noopener">${btn('اكتشف المؤسسة', { style: 'primary', size: 'sm' })}</a>
            </aside>
          </div>
        </div>
      </section>

      <section class="section" id="discover">
        <div class="container">
          <div style="text-align:center;margin-bottom:36px">
            <div class="eyebrow">بوابة واحدة، مسارات متعددة</div>
            <h2 class="h2-section" style="margin:6px 0">فضاء مخصص لك</h2>
            <p style="margin:0;color:var(--muted)">معلومات وخدمات تلائم احتياجاتك، أينما كنت</p>
          </div>
          <div class="aud-grid">
            ${[
              ['مواطن', 'أنا مواطن', 'خدماتك الإدارية والاجتماعية، في مكان واحد.'],
              ['مقاول ومهني', 'أنا مقاول', 'كل ما تحتاجه لإنشاء وتطوير مقاولتك.'],
              ['مستثمر', 'أنا سائح أو مستثمر', 'اكتشف المغرب وفرص الاستثمار والسفر.']
            ].map(([aud, t, d]) => `
              <div class="aud-card">
                <h3 class="h3-card" style="font-size:20px">${t}</h3>
                <p style="margin:0;color:var(--muted)">${d}</p>
                ${btn('اكتشف فضاءك', { style: 'secondary', size: 'sm', attrs: `data-jump-audience="${aud}"` })}
              </div>
            `).join('')}
          </div>
        </div>
      </section>
      ${renderFooter()}
    `;
  }

  function renderServices() {
    const filtered = D.services.filter(s => {
      if (state.srvAudience && s.audience !== state.srvAudience) return false;
      if (state.srvScope !== 'الكل' && s.scope !== state.srvScope) return false;
      if (state.srvCategory !== 'الكل' && s.category !== state.srvCategory) return false;
      if (state.srvQuery.trim()) {
        const q = state.srvQuery.trim();
        return s.title.includes(q) || s.agency.includes(q) || s.category.includes(q);
      }
      return true;
    });
    const cats = ['الكل', 'الوثائق الرسمية', 'الدعم الاجتماعي', 'الصحة', 'التعليم', 'المقاولة', 'الرقمية العمومية'];
    return `
      ${renderHeader('services')}
      <section class="services-hero">
        <div class="container">
          <div class="breadcrumb">الرئيسية / الخدمات الرقمية</div>
          <h1 class="h1-page" style="color:#fff">خدماتك الرقمية، أقرب إليك</h1>
          <p>بوابة واحدة لإنجاز معاملاتك والوصول إلى خدماتك الحكومية بسهولة وأمان.</p>
          <a href="https://www.identitenumerique.ma" target="_blank" rel="noopener">${btn('الدخول إلى حسابك الحكومي', { style: 'secondary', size: 'md' })}</a>
        </div>
      </section>
      <section class="section" style="background:var(--parchment)">
        <div class="container">
          <div class="filter-card">
            <h2 class="h3-card" style="font-size:20px">عن أي خدمة تبحث؟</h2>
            <div class="search-input-box">
              ${ICONS.search}
              <input id="srvSearchInput" type="text" value="${state.srvQuery}" placeholder="اسم الخدمة، الجهة المسؤولة أو الوثائق المطلوبة..." />
            </div>
            <div class="scope-radios">
              <strong style="font-family:var(--font-nav)">نطاق البحث:</strong>
              ${['الكل', 'العموم', 'مقاولون ومهنيون'].map(sc => `
                <label><input type="radio" name="scope" value="${sc}" ${state.srvScope === sc ? 'checked' : ''} /><span>${sc}</span></label>
              `).join('')}
            </div>
          </div>

          <div class="tab-strip" role="tablist" aria-label="الخدمات حسب الشريحة">
            ${['مواطن', 'مقاول ومهني', 'مستثمر', 'مقيم بالخارج'].map(a => `
              <button class="tab-btn ${state.srvAudience === a ? 'active' : ''}" data-srv-aud="${a}">${a}</button>
            `).join('')}
          </div>

          <div class="section-head">
            <h2 class="h2-section">الخدمات الأكثر استخداماً (${filtered.length} خدمات)</h2>
            <select class="select-ma" id="srvCategorySelect" aria-label="تصنيف الخدمات">
              ${cats.map(c => `<option value="${c}" ${state.srvCategory === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>

          ${filtered.length ? `
            <div class="services-grid">
              ${filtered.map(s => `
                <article class="srv-card">
                  <div class="srv-card-top">
                    <div class="icon-chip" style="background:var(--gold-100);color:var(--navy-900)">${ICONS[s.icon]}</div>
                    <span class="badge badge-${s.tone}">${s.status}</span>
                  </div>
                  <h3 class="h3-card">${s.title}</h3>
                  <p class="srv-agency">${s.agency}</p>
                  <div class="srv-dur">${ICONS.clock}<span>${s.duration}</span></div>
                  <div class="srv-foot">
                    ${btn('ابدأ الخدمة', { style: 'secondary', size: 'sm', attrs: `data-open-srv="${s.id}"` })}
                  </div>
                </article>
              `).join('')}
            </div>
          ` : `<div class="comp-panel" style="text-align:center"><p style="margin:0">لا توجد خدمات مطابقة لمعايير البحث الحالية. جرّب تغيير نطاق البحث أو الشريحة.</p></div>`}
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div style="text-align:center;margin-bottom:28px">
            <h2 class="h2-section">أسئلة شائعة ومساعدة</h2>
            <p style="color:var(--muted);margin:6px 0 0">كل ما تحتاج معرفته للاستفادة من خدماتك الرقمية</p>
          </div>
          <div class="faq-wrap">
            ${D.faqs.map(f => `
              <details class="faq-item">
                <summary>${f.q}</summary>
                <p>${f.a}</p>
                <a href="${f.url}" target="_blank" rel="noopener">${btn('زيارة المنصة الرسمية', { style: 'secondary', size: 'sm' })}</a>
              </details>
            `).join('')}
          </div>
        </div>
      </section>
      ${renderFooter()}
    `;
  }

  function renderNews() {
    const cats = ['الكل', 'الأنشطة الملكية', 'الحكومية', 'الصحراء', 'الاقتصاد', 'رياضة'];
    const filtered = D.news.filter(n => {
      if (state.newsCat !== 'الكل' && n.category !== state.newsCat) return false;
      if (state.newsDate && n.date !== state.newsDate) return false;
      if (state.newsQuery.trim() && !n.title.includes(state.newsQuery.trim()) && !n.excerpt.includes(state.newsQuery.trim())) return false;
      return true;
    });
    const perPage = 6;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (state.newsPage > totalPages) state.newsPage = totalPages;
    const visible = state.newsShowAll ? filtered : filtered.slice((state.newsPage - 1) * perPage, state.newsPage * perPage);
    const featured = D.news[0];

    return `
      ${renderHeader('news')}
      <section class="news-hero">
        <div class="container">
          <div class="breadcrumb">الرئيسية / الأخبار والمستجدات</div>
          <h1 class="h1-page">الأخبار والمستجدات</h1>
          <p class="lead" style="margin-top:6px">واكبوا آخر أخبار المملكة وأبرز مستجداتها</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="news-toolbar">
            <input id="newsSearchInput" type="text" value="${state.newsQuery}" placeholder="ابحث في الأخبار بالكلمات المفتاحية..." />
            <select class="select-ma" id="newsCatSelect" aria-label="تصنيف الأخبار">
              ${cats.map(c => `<option value="${c}" ${state.newsCat === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
            <input id="newsDateInput" type="date" value="${state.newsDate}" aria-label="تاريخ الخبر" />
          </div>

          <div class="featured-card">
            <img src="${featured.image}" alt="معالم المغرب وتراثه المعماري" />
            <div class="featured-body">
              <span class="badge badge-gold">في الواجهة</span>
              <h2>${featured.title}</h2>
              <p>${featured.excerpt}</p>
              ${btn('اقرأ الخبر', { style: 'secondary', size: 'md', attrs: `data-open-news="${featured.id}"` })}
            </div>
          </div>

          <div class="tab-strip" role="tablist" aria-label="تصنيفات الأخبار">
            ${cats.map(c => `<button class="tab-btn ${state.newsCat === c ? 'active' : ''}" data-news-cat="${c}">${c}</button>`).join('')}
          </div>

          <div class="news-layout">
            <aside class="picks-card">
              <h2 class="h3-card" style="font-size:19px">مختارات التحرير</h2>
              <ol class="picks-list">
                ${D.news.slice(0, 5).map((n, i) => `
                  <li><button data-open-news="${n.id}"><span class="pick-num">${i + 1}</span><span>${n.title}</span></button></li>
                `).join('')}
              </ol>
              <a style="font-size:12px;color:var(--crimson-600);font-weight:700" href="https://maroc.ma/ar" target="_blank" rel="noopener">المزيد من المصادر الرسمية ‹</a>
              <p style="font-size:11px;color:var(--muted);margin:8px 0 0">المحتوى المعروض توضيحي لمقترح إعادة التصميم.</p>
              <form class="newsletter-box" id="newsletterForm">
                <h3 class="h3-card" style="font-size:16px">النشرة البريدية</h3>
                <p style="font-size:12px;color:var(--muted);margin:0">اشترك لتبقى على اطلاع بمستجدات البوابة.</p>
                <input type="email" required placeholder="بريدك الإلكتروني" />
                <label style="display:flex;align-items:flex-start;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" required /><span>أوافق على حفظ بريدي للاشتراك في النشرة.</span></label>
                ${btn('اشترك الآن', { style: 'primary', size: 'sm', attrs: 'type="submit"' })}
              </form>
            </aside>
            <div>
              <div class="news-grid-2">${visible.map(renderNewsCard).join('')}</div>
              <div class="pagination-bar">
                ${!state.newsShowAll && filtered.length > perPage ? btn('تحميل المزيد', { style: 'secondary', size: 'md', attrs: 'data-load-more="1"' }) : '<span></span>'}
                <div class="page-btns" aria-label="ترقيم صفحات الأخبار">
                  <button class="pg-btn" ${state.newsPage <= 1 ? 'disabled' : ''} data-pg="${state.newsPage - 1}">السابق</button>
                  ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `<button class="pg-btn ${state.newsPage === p ? 'active' : ''}" data-pg="${p}">${p}</button>`).join('')}
                  <button class="pg-btn" ${state.newsPage >= totalPages ? 'disabled' : ''} data-pg="${state.newsPage + 1}">التالي</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      ${renderFooter()}
    `;
  }

  function renderCompareCard({ key, title, beforeTitle, afterTitle, img, beforeSub, afterSub, notes }) {
    const pos = state.baPos[key];
    return `
      <div class="ba-card">
        <div class="ba-head">
          <h3>${title}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="badge badge-navy">قبل · Tajawal الأصلي</span>
            <span class="badge badge-gold">بعد · الهوية المغربية التراثية</span>
          </div>
        </div>
        <div class="ba-stage" data-ba-key="${key}">
          <span class="ba-tag ba-tag-before">قبل (الأصل)</span>
          <span class="ba-tag ba-tag-after">بعد (إعادة التصميم)</span>

          <!-- BEFORE LAYER -->
          <div class="ba-layer ba-before-layer">
            <div class="ba-mock-nav">
              <strong style="font-family:Georgia,serif;font-size:20px"><span style="color:#C1272D">Maroc</span>.ma</strong>
              <span style="color:#657185">الرئيسية · الأخبار · الخدمات · اكتشف المغرب</span>
              <span style="border:1px solid #ccd2db;padding:4px 12px;border-radius:6px;font-size:12px">تسجيل الدخول</span>
            </div>
            <div class="ba-mock-hero">
              <div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start">
                <span style="color:#997628;font-size:12px;font-weight:700">أصالة. تنوع. مستقبل.</span>
                <h2 style="margin:0;font-size:32px;font-family:var(--font-original);font-weight:700;line-height:1.4">${beforeTitle}</h2>
                <p style="margin:0;color:#687385;font-size:15px">${beforeSub}</p>
                <div style="display:flex;gap:10px;margin-top:6px">
                  <span style="background:#C1272D;color:#fff;padding:10px 20px;border-radius:6px;font-size:13px;font-weight:700">استعرض الخدمات ←</span>
                  <span style="border:1px solid #c4ccd6;padding:10px 20px;border-radius:6px;font-size:13px;font-weight:700">آخر الأخبار</span>
                </div>
              </div>
              <img src="${img}" alt="" />
            </div>
          </div>

          <!-- AFTER LAYER -->
          <div class="ba-layer ba-after-layer" style="clip-path: inset(0 0 0 ${pos}%)">
            <div class="ba-mock-nav" style="border-bottom:2px solid var(--gold-500);background:var(--white)">
              <strong style="font-family:var(--font-quote);font-size:22px"><span style="color:#C1272D">Maroc</span>.ma</strong>
              <span style="font-family:var(--font-nav);color:var(--navy-900);font-weight:600">الرئيسية · الأخبار · الخدمات · اكتشف المغرب</span>
              <span class="btn-ma btn-primary btn-sm" style="pointer-events:none">تسجيل الدخول الموحد</span>
            </div>
            <div class="ba-mock-hero" style="background:var(--parchment)">
              <div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start">
                <span class="eyebrow gold"><span class="eyebrow-rule"></span>هوية مغربية تراثية · 8pt Grid</span>
                <h2 style="margin:0;font-size:36px;font-family:var(--font-h1);font-weight:700;line-height:1.5;color:var(--navy-900)">${afterTitle}</h2>
                <p style="margin:0;font-family:var(--font-body);font-weight:300;color:var(--muted);font-size:16px">${afterSub}</p>
                <div style="display:flex;gap:12px;margin-top:6px">
                  <span class="btn-ma btn-primary btn-md" style="pointer-events:none"><span>استعرض الخدمات</span>${ICONS.arrow}</span>
                  <span class="btn-ma btn-secondary btn-md" style="pointer-events:none"><span>آخر الأخبار</span>${ICONS.arrow}</span>
                </div>
              </div>
              <img src="${img}" alt="" style="border-radius:20px 20px 6px 6px;border:2px solid var(--gold-500);box-shadow:var(--shadow-hover)" />
            </div>
          </div>

          <div class="ba-divider" style="left:${pos}%">
            <div class="ba-handle">‹ ›</div>
          </div>
          <input class="ba-range" type="range" min="5" max="95" value="${pos}" data-ba-slider="${key}" aria-label="شريط مقارنة قبل وبعد — ${title}" />
        </div>
        <div class="ba-notes">${notes.map(([k, v]) => `<div><strong>${k}:</strong> ${v}</div>`).join('')}</div>
      </div>
    `;
  }

  function renderCompare() {
    return `
      <div class="ba-page">
        <div class="container">
          <div style="text-align:center;margin-bottom:36px">
            <div class="eyebrow gold"><span class="eyebrow-rule"></span><span>اسحب الشريط الفاصل للمقارنة الحية</span></div>
            <h1 class="h1-page" style="margin:8px 0">نماذج المقارنة «قبل / بعد» للصفحات الثلاث</h1>
            <p class="lead">مقارنة تفاعلية بين النسخة الأصلية (خط Tajawal وأزرار مسطحة) والنسخة المعاد تصميمها بالهوية المغربية التراثية.</p>
          </div>
          ${renderCompareCard({
            key: 'home',
            title: '1. الصفحة الرئيسية  (/)',
            beforeTitle: 'المغرب.. أصالة متجذرة، وطموح يتجدد',
            afterTitle: 'المغرب.. أصالة متجذرة، <span style="color:var(--crimson-600)">وطموح يتجدد</span>',
            img: 'public/images/morocco-2.jpg',
            beforeSub: 'بوابتكم إلى أخبار المملكة وخدماتها ومؤسساتها. مغرب يجمعنا، ومستقبل نبنيه معاً.',
            afterSub: 'بوابتكم إلى أخبار المملكة وخدماتها ومؤسساتها. مغرب يجمعنا، ومستقبل نبنيه معاً.',
            notes: [['العنوان', 'Tajawal ← Aref Ruqaa Bold'], ['الأزرار', 'مستطيل أحمر ← قوسي مزدوج الإطار (كحلي + ذهبي)'], ['الخلفية', 'رمادي بارد ← رقّ مغربي دافئ #FBF8F3']]
          })}
          ${renderCompareCard({
            key: 'services',
            title: '2. صفحة الخدمات الرقمية  (/services)',
            beforeTitle: 'خدماتك الرقمية، أقرب إليك',
            afterTitle: 'خدماتك الرقمية، أقرب إليك',
            img: 'public/images/morocco-0.jpg',
            beforeSub: 'بوابة واحدة لإنجاز معاملاتك والوصول إلى خدماتك الحكومية بسهولة وأمان.',
            afterSub: 'بوابة واحدة لإنجاز معاملاتك والوصول إلى خدماتك الحكومية بسهولة وأمان.',
            notes: [['البطاقات', 'إطار رمادي مسطح ← قوس محرابي مع Hover ذهبي'], ['الوسوم', 'Tajawal ← Changa SemiBold (زمردي / عنبري)'], ['العناوين الفرعية', 'Tajawal ← Reem Kufi SemiBold']]
          })}
          ${renderCompareCard({
            key: 'news',
            title: '3. صفحة الأخبار والمستجدات  (/news)',
            beforeTitle: 'الأخبار والمستجدات',
            afterTitle: 'الأخبار والمستجدات',
            img: 'public/images/morocco-1.jpg',
            beforeSub: 'واكبوا آخر أخبار المملكة وأبرز مستجداتها ومختارات التحرير.',
            afterSub: 'واكبوا آخر أخبار المملكة وأبرز مستجداتها ومختارات التحرير.',
            notes: [['القوائم والتبويب', 'Tajawal ← El Messiri SemiBold'], ['الفقرات', 'Tajawal ← Almarai Regular/Light'], ['الترقيم والشعار', 'خط قياسي ← Rakkas & Katibeh']]
          })}
        </div>
      </div>
    `;
  }

  function renderComponents() {
    return `
      <div class="comp-page">
        <div class="container">
          <div style="text-align:center;margin-bottom:36px">
            <div class="eyebrow gold"><span class="eyebrow-rule"></span><span>MAROC.MA HERITAGE DESIGN SYSTEM</span></div>
            <h1 class="h1-page" style="margin:8px 0">مكتبة المكوّنات القابلة لإعادة الاستخدام والخطوط</h1>
            <p class="lead">جميع الحالات التفاعلية (Default / Hover / Pressed / Disabled) ونظام الخطوط الستة والأزرار القوسية المزدوجة الإطار.</p>
          </div>

          <div class="comp-panel">
            <h3>نظام الخطوط المغربي التراثي (6 أدوار موحّدة)</h3>
            <p>مُحمّلة مباشرة من Google Fonts ومتطابقة مع ملف Figma.</p>
            <table class="typo-table">
              <tr><td style="width:230px;font-family:var(--font-nav);color:var(--crimson-600);font-weight:700">العناوين الرئيسية (H1)</td><td style="width:170px;font-size:13px;color:var(--muted)">Aref Ruqaa Bold<br>(بديل: Amiri Bold)</td><td style="font-family:var(--font-h1);font-size:32px;font-weight:700">المغرب.. أصالة متجذرة، وطموح يتجدد</td></tr>
              <tr><td style="font-family:var(--font-nav);color:var(--crimson-600);font-weight:700">العناوين الفرعية (H2/H3)</td><td style="font-size:13px;color:var(--muted)">Reem Kufi SemiBold</td><td style="font-family:var(--font-h2);font-size:24px;font-weight:600">كيف يمكننا مساعدتك؟ · الأخبار والمستجدات</td></tr>
              <tr><td style="font-family:var(--font-nav);color:var(--crimson-600);font-weight:700">شريط التنقل والقوائم</td><td style="font-size:13px;color:var(--muted)">El Messiri SemiBold</td><td style="font-family:var(--font-nav);font-size:16px;font-weight:600">الرئيسية · الأخبار والمستجدات · الخدمات الرقمية · اكتشف المغرب</td></tr>
              <tr><td style="font-family:var(--font-nav);color:var(--crimson-600);font-weight:700">النصوص الأساسية</td><td style="font-size:13px;color:var(--muted)">Almarai Regular/Light</td><td style="font-family:var(--font-body);font-size:16px">بوابتكم إلى أخبار المملكة وخدماتها ومؤسساتها. مغرب يجمعنا، ومستقبل نبنيه معاً.</td></tr>
              <tr><td style="font-family:var(--font-nav);color:var(--crimson-600);font-weight:700">الأزرار والوسوم</td><td style="font-size:13px;color:var(--muted)">Changa SemiBold</td><td style="font-family:var(--font-ui);font-size:15px;font-weight:600">استعرض الخدمات · متصل إلكترونياً · الأنشطة الملكية</td></tr>
              <tr><td style="font-family:var(--font-nav);color:var(--crimson-600);font-weight:700">الاقتباسات والشعار</td><td style="font-size:13px;color:var(--muted)">Rakkas / Katibeh</td><td style="font-family:var(--font-quote);font-size:26px">مغرب يجمعنا — Maroc.ma</td></tr>
            </table>
          </div>

          <div class="comp-panel">
            <h3>الأزرار المغربية الموحّدة (Mihrab Arc + Double Border)</h3>
            <p>Primary بلون داكن مع إطار داخلي ذهبي · Secondary بحدود فقط · كل الأحجام (Small / Medium / Large) وكل الحالات.</p>
            ${['lg', 'md', 'sm'].map(sz => `
              <div class="comp-row">
                ${btn('افتراضي (Default)', { style: 'primary', size: sz })}
                ${btn('تحويم (Hover)', { style: 'primary', size: sz, extraClass: 'is-hover' })}
                ${btn('ضغط (Pressed)', { style: 'primary', size: sz, extraClass: 'is-pressed' })}
                ${btn('معطّل (Disabled)', { style: 'primary', size: sz, attrs: 'disabled' })}
              </div>
              <div class="comp-row" style="margin-bottom:24px">
                ${btn('افتراضي (Default)', { style: 'secondary', size: sz })}
                ${btn('تحويم (Hover)', { style: 'secondary', size: sz, extraClass: 'is-hover' })}
                ${btn('ضغط (Pressed)', { style: 'secondary', size: sz, extraClass: 'is-pressed' })}
                ${btn('معطّل (Disabled)', { style: 'secondary', size: sz, attrs: 'disabled' })}
              </div>
            `).join('')}
            <div class="comp-row">
              <span class="badge badge-crimson">الأنشطة الملكية</span>
              <span class="badge badge-navy">الحكومية</span>
              <span class="badge badge-gold">في الواجهة</span>
              <span class="badge badge-emerald">متصل إلكترونياً</span>
              <span class="badge badge-amber">بموعد</span>
            </div>
          </div>

          <div class="comp-panel">
            <h3>بطاقة الخدمة (Card/Service — Default / Hover / Pressed / Disabled)</h3>
            <p>Auto Layout متجاوب ومرتبط بالشارات والأزرار المغربية.</p>
            <div class="comp-grid-4">
              ${['', 'is-hover', 'is-pressed', 'is-disabled'].map((cls, i) => `
                <article class="srv-card ${cls}">
                  <div class="srv-card-top">
                    <div class="icon-chip" style="background:var(--gold-100);color:var(--navy-900)">${ICONS.heart}</div>
                    <span class="badge badge-emerald">${['Default', 'Hover', 'Pressed', 'Disabled'][i]}</span>
                  </div>
                  <h3 class="h3-card">الدعم الاجتماعي المباشر</h3>
                  <p class="srv-agency">رئاسة الحكومة</p>
                  <div class="srv-dur">${ICONS.clock}<span>حسب دراسة الملف</span></div>
                  <div class="srv-foot">${btn('ابدأ الخدمة', { style: 'secondary', size: 'sm', extraClass: cls, attrs: i === 3 ? 'disabled' : '' })}</div>
                </article>
              `).join('')}
            </div>
          </div>

          <div class="comp-panel">
            <h3>بطاقة الخبر (Card/News — Default / Hover / Pressed / Disabled)</h3>
            <p>صورة أصلية + شارة Changa + عنوان Reem Kufi + مقتطف Almarai.</p>
            <div class="comp-grid-4">
              ${['', 'is-hover', 'is-pressed', 'is-disabled'].map((cls, i) => `
                <article class="news-card ${cls}">
                  <img class="news-card-img" style="height:140px" src="public/images/morocco-0.jpg" alt="" />
                  <div class="news-card-body">
                    <div class="news-card-meta"><span class="badge badge-crimson">${['Default', 'Hover', 'Pressed', 'Disabled'][i]}</span><span class="news-time">قبل 40 يوماً</span></div>
                    <h3 class="h3-card" style="font-size:15px">المغرب، أرض اللقاء والتنوع الثقافي والحضاري</h3>
                    <div class="news-card-foot">${btn('اقرأ المزيد', { style: 'secondary', size: 'sm', extraClass: cls, attrs: i === 3 ? 'disabled' : '' })}</div>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!state.modal) return '';
    if (state.modal.type === 'news') {
      const n = state.modal.item;
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal-panel" role="dialog" aria-modal="true" onclick="event.stopPropagation()">
            <div class="modal-head">
              <h2>${n.title}</h2>
              <button class="modal-close" data-close-modal="1" aria-label="إغلاق">×</button>
            </div>
            <div class="modal-body">
              <img src="${n.image}" alt="" />
              <div style="display:flex;gap:12px;align-items:center"><span class="badge badge-${n.tone}">${n.category}</span><span class="news-time">${n.time}</span></div>
              <p class="lead" style="font-size:16px">${n.excerpt}</p>
              <a href="${n.source}" target="_blank" rel="noopener">${btn('زيارة المصدر الرسمي', { style: 'primary', size: 'md' })}</a>
            </div>
          </div>
        </div>
      `;
    }
    if (state.modal.type === 'service') {
      const s = state.modal.item;
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal-panel" role="dialog" aria-modal="true" onclick="event.stopPropagation()">
            <div class="modal-head">
              <h2>${s.title}</h2>
              <button class="modal-close" data-close-modal="1" aria-label="إغلاق">×</button>
            </div>
            <div class="modal-body">
              <div style="display:flex;gap:10px;align-items:center"><span class="badge badge-${s.tone}">${s.status}</span><span style="color:var(--muted);font-size:13px">${s.agency}</span></div>
              <div class="srv-dur">${ICONS.clock}<span>مدة المعالجة: ${s.duration}</span></div>
              <p style="margin:0;font-size:14px;color:var(--muted)">تختلف الوثائق حسب وضعيتكم؛ يرجى مراجعة الشروط على المنصة الرسمية.</p>
              <div style="background:var(--gold-50);border:1px solid var(--gold-200);padding:12px 16px;border-radius:10px;font-size:13px">سيتم توجيهك إلى المنصة الرسمية للجهة المسؤولة. راجع الشروط والوثائق المحدّثة قبل تقديم الطلب.</div>
              <a href="${s.url}" target="_blank" rel="noopener">${btn('الانتقال إلى الخدمة الرسمية', { style: 'primary', size: 'md' })}</a>
            </div>
          </div>
        </div>
      `;
    }
    return '';
  }

  function render() {
    let body = '';
    if (state.view === 'home') body = renderHome();
    else if (state.view === 'services') body = renderServices();
    else if (state.view === 'news') body = renderNews();
    else if (state.view === 'compare') body = renderCompare();
    else body = renderComponents();
    app.innerHTML = renderStudioBar() + body + renderModal();
    bindEvents();
  }

  function bindEvents() {
    app.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', e => {
      e.preventDefault();
      state.view = el.dataset.view;
      state.mobileMenu = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    }));
    app.querySelectorAll('[data-scroll-discover]').forEach(el => el.addEventListener('click', e => {
      e.preventDefault();
      state.view = 'home';
      render();
      setTimeout(() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' }), 60);
    }));
    app.querySelectorAll('[data-toggle-menu]').forEach(el => el.addEventListener('click', () => {
      state.mobileMenu = !state.mobileMenu;
      render();
    }));
    app.querySelectorAll('[data-lang]').forEach(el => el.addEventListener('click', () => {
      state.lang = el.dataset.lang;
      render();
    }));
    app.querySelectorAll('[data-inst]').forEach(el => el.addEventListener('click', () => {
      state.instKey = el.dataset.inst;
      render();
    }));
    app.querySelectorAll('[data-jump-category]').forEach(el => el.addEventListener('click', () => {
      state.view = 'services';
      state.srvCategory = el.dataset.jumpCategory;
      state.srvAudience = 'مواطن';
      window.scrollTo({ top: 0 });
      render();
    }));
    app.querySelectorAll('[data-jump-audience]').forEach(el => el.addEventListener('click', () => {
      state.view = 'services';
      state.srvAudience = el.dataset.jumpAudience;
      state.srvCategory = 'الكل';
      window.scrollTo({ top: 0 });
      render();
    }));
    app.querySelectorAll('[data-srv-aud]').forEach(el => el.addEventListener('click', () => {
      state.srvAudience = el.dataset.srvAud;
      render();
    }));
    app.querySelectorAll('input[name="scope"]').forEach(el => el.addEventListener('change', () => {
      state.srvScope = el.value;
      render();
    }));
    document.getElementById('srvCategorySelect')?.addEventListener('change', e => {
      state.srvCategory = e.target.value;
      render();
    });
    document.getElementById('srvSearchInput')?.addEventListener('input', e => {
      state.srvQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('srvSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    document.getElementById('globalSearchForm')?.addEventListener('submit', e => {
      e.preventDefault();
      state.srvQuery = new FormData(e.target).get('q') || '';
      state.view = 'services';
      render();
    });
    app.querySelectorAll('[data-news-cat]').forEach(el => el.addEventListener('click', () => {
      state.newsCat = el.dataset.newsCat;
      state.newsPage = 1;
      state.newsShowAll = false;
      render();
    }));
    document.getElementById('newsCatSelect')?.addEventListener('change', e => {
      state.newsCat = e.target.value;
      state.newsPage = 1;
      render();
    });
    document.getElementById('newsDateInput')?.addEventListener('change', e => {
      state.newsDate = e.target.value;
      state.newsPage = 1;
      render();
    });
    document.getElementById('newsSearchInput')?.addEventListener('input', e => {
      state.newsQuery = e.target.value;
      state.newsPage = 1;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('newsSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    app.querySelectorAll('[data-load-more]').forEach(el => el.addEventListener('click', () => {
      state.newsShowAll = true;
      render();
    }));
    app.querySelectorAll('[data-pg]').forEach(el => el.addEventListener('click', () => {
      state.newsPage = Number(el.dataset.pg);
      state.newsShowAll = false;
      render();
    }));
    document.getElementById('newsletterForm')?.addEventListener('submit', e => {
      e.preventDefault();
      e.target.innerHTML = '<div style="color:var(--emerald-700);font-family:var(--font-ui);font-weight:700;text-align:center">✓ تم تسجيل اشتراكك في النشرة البريدية بنجاح!</div>';
    });
    app.querySelectorAll('[data-open-news]').forEach(el => el.addEventListener('click', () => {
      const item = D.news.find(n => n.id === Number(el.dataset.openNews));
      if (item) { state.modal = { type: 'news', item }; render(); }
    }));
    app.querySelectorAll('[data-open-srv]').forEach(el => el.addEventListener('click', () => {
      const item = D.services.find(s => s.id === Number(el.dataset.openSrv));
      if (item) { state.modal = { type: 'service', item }; render(); }
    }));
    app.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', () => {
      state.modal = null;
      render();
    }));
    // Live Before/After slider drag!
    app.querySelectorAll('[data-ba-slider]').forEach(inp => inp.addEventListener('input', () => {
      const key = inp.dataset.baSlider;
      const val = Number(inp.value);
      state.baPos[key] = val;
      const stage = inp.closest('.ba-stage');
      if (stage) {
        const after = stage.querySelector('.ba-after-layer');
        const div = stage.querySelector('.ba-divider');
        if (after) after.style.clipPath = `inset(0 0 0 ${val}%)`;
        if (div) div.style.left = `${val}%`;
      }
    }));
  }

  render();
})();
